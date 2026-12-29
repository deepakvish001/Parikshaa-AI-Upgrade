import { randomUUID } from "node:crypto";

// Stands for the payment page. It opens a payment and gives the address to send the buyer to.
// When the buyer has paid, the page sends {"type": "paid", "session": "…"} to /payments/events.
export function openPayment(price) {
  const session = randomUUID();
  return { session, address: `https://pay.example/${session}?rupees=${price}` };
}
