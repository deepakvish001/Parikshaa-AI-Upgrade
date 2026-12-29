import { COURIER_URL } from "./courier.js";
import { change } from "./orders.js";

async function askCourier({ no, pin, grams }) {
  const answer = await fetch(`${COURIER_URL}/bookings`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ order: no, pin, grams }),
  });
  return answer.json();
}

export async function book(order) {
  try {
    const { slip = null } = await askCourier(order);
    return { status: 200, body: change(order.no, { state: "booked", slip }) };
  } catch (error) {
    console.error(`${order.no} not booked: ${error.message}`);
    return { status: 502, body: { error: "The courier did not answer" } };
  }
}
