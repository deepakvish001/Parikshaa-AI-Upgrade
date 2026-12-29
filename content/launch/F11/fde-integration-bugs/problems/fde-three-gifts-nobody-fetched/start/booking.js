import { COURIER_URL } from "./courier.js";
import { change } from "./orders.js";

async function askCourier({ no, pin, grams }) {
  try {
    const answer = await fetch(`${COURIER_URL}/bookings`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ order: no, pin, grams }),
    });
    return await answer.json();
  } catch {
    return {};
  }
}

export async function book(order) {
  const { slip = null } = await askCourier(order);
  return change(order.no, { state: "booked", slip });
}
