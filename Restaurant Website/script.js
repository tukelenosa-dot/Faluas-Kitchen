const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
const dateInput = document.querySelector('input[name="date"]');
if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
document.querySelector('#booking-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const message = document.querySelector('.form-message');
  const summary = `Hello Falua's Kitchen! I'd like to request a reservation. Name: ${data.get('name')}; Email: ${data.get('email')}; Date: ${data.get('date')}; Time: ${data.get('time')}; Guests: ${data.get('guests')}; Occasion: ${data.get('occasion') || 'Not specified'}.`;
  message.textContent = 'Your details are ready. This demo form does not send reservations to a restaurant yet.';
  const whatsappNumber = ''; // Add your restaurant WhatsApp number with country code to enable WhatsApp booking.
  if (whatsappNumber) window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`, '_blank');
});
