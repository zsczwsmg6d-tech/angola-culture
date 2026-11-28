(function () {
  var nav = document.querySelector('.nav'), menu = document.getElementById('menu'),
      burger = document.querySelector('.burger'), top = document.getElementById('top'),
      bar = document.querySelector('.progress');
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('solid', y > 60 || menu.classList.contains('open'));
    top.classList.toggle('show', y > 600);
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function close() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); onScroll(); }
  burger.addEventListener('click', function () {
    var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); onScroll();
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  function mark(img) { var f = img.closest('.fig'); if (f) { f.classList.add('broken'); f.setAttribute('data-label', img.alt); } }
  document.querySelectorAll('.fig img').forEach(function (img) {
    img.addEventListener('error', function () { mark(img); });
    if (img.complete && img.naturalWidth === 0) mark(img);
  });
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });
})();
