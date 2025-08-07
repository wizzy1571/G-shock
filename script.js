// Select all Buy Now buttons
const buyButtons = document.querySelectorAll('.buy-btn');
const modal = document.getElementById('order-modal');
const closeBtn = document.querySelector('.close');
const selectedWatchInput = document.getElementById('selected-watch');
const orderForm = document.getElementById('order-form');

// Show modal and fill watch info
buyButtons.forEach(button => {
  button.addEventListener('click', () => {
    const watchName = button.getAttribute('data-name');
    selectedWatchInput.value = watchName;
    modal.style.display = 'flex';
  });
});

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Handle form submission
orderForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('customer-name').value;
  const address = document.getElementById('customer-address').value;
  const phone = document.getElementById('customer-phone').value;
  const watch = document.getElementById('selected-watch').value;

  const message = `Hello, I want to order this watch:\n\nWatch: ${watch}\nName: ${name}\nAddress: ${address}\nPhone: ${phone}`;
  const encoded = encodeURIComponent(message);
  const whatsappNumber = '2349073776170'; 

  window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');
});