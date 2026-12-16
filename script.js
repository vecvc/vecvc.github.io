var items = document.querySelectorAll('.type');
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeElement(el, next) {
  var text = el.textContent;
  var speed = Number(el.dataset.speed) || 50;

  var full = document.createElement('span');
  full.className = 'sr-only';
  full.textContent = text;

  var shown = document.createElement('span');
  shown.className = 'typing';
  shown.setAttribute('aria-hidden', 'true');

  var rest = document.createElement('span');
  rest.className = 'rest';
  rest.setAttribute('aria-hidden', 'true');
  rest.textContent = text;

  el.textContent = '';
  el.append(full, shown, rest);

  var i = 0;
  var timer = setInterval(function () {
    i++;
    shown.textContent = text.slice(0, i);
    rest.textContent = text.slice(i);

    if (i >= text.length) {
      clearInterval(timer);
      shown.classList.remove('typing');
      next();
    }
  }, speed);
}

function typeAll(index) {
  if (index >= items.length) return;
  typeElement(items[index], function () {
    typeAll(index + 1);
  });
}

if (!reduceMotion && items.length > 0) {
  typeAll(0);
}

var links = document.querySelectorAll('.menu a');
var sections = document.querySelectorAll('main section');

function markActive() {
  var current = sections[0].id;

  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= 140) {
      current = section.id;
    }
  });

  links.forEach(function (link) {
    if (link.getAttribute('href') === '#' + current) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

window.addEventListener('scroll', markActive);
window.addEventListener('resize', markActive);
markActive();
