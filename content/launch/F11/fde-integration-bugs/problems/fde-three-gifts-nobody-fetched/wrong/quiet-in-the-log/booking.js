import { COURIER_URL } from "./courier.js";
import { change } from "./orders.js";

async function askCourier({ no, pin, grams }) {
  const answer = await fetch(`${COURIER_URL}/bookings`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ order: no, pin, grams }),
  });
  if (answer.status === 201) return { slip: (await answer.json()).slip };
  if (answer.status === 422) return { refused: (await answer.json()).error };
  throw new Error(`the courier answered ${answer.status}`);
}

export async function book(order) {
  try {
    const { slip, refused } = await askCourier(order);
    if (slip) return { status: 200, body: change(order.no, { state: "booked", slip }) };
    return { status: 422, body: { error: refused } };
  } catch {
    return { status: 502, body: { error: "The courier did not answer" } };
  }
}
