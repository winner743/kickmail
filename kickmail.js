/*! KickMail SDK — EmailJS-style client */
(function (w) {
  var API = 'https://script.google.com/macros/s/AKfycbwsTCAt9L2yZFjDSSOyOj34_lE7G3Rhx2SLUxcq6tfdyV43ZFnmtO2StCa2x4cW56G_/exec', PK = '';
  function call(body) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); }, function () { throw { status: 0, text: 'Network error' }; })
      .then(function (j) { if (!j.ok) throw { status: j.status, text: j.text }; return j; });
  }
  function key(o) { return (o && (typeof o === 'string' ? o : o.publicKey)) || PK; }
  w.kickmail = {
    init: function (o) { PK = typeof o === 'string' ? o : (o && o.publicKey) || ''; },
    send: function (serviceId, templateId, params, opts) {
      return call({ action: 'send', service_id: serviceId, template_id: templateId, template_params: params || {}, public_key: key(opts) });
    },
    sendForm: function (serviceId, templateId, form, opts) {
      if (typeof form === 'string') form = document.querySelector(form);
      var p = {}; new FormData(form).forEach(function (v, k) { p[k] = v; });
      return this.send(serviceId, templateId, p, opts);
    },
    verifyOtp: function (serviceId, email, code, opts) {
      return call({ action: 'otp.verify', service_id: serviceId, to_email: email, code: code, public_key: key(opts) });
    }
  };
})(window);
