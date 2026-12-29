import { COURIER_URL } from "./outside.js";

const ASKS = 3;

export async function bookParcel({ no, town }) {
  for (let n = 1; n <= ASKS; n += 1) {
    const answer = await fetch(`${COURIER_URL}/parcels`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ order: no, town }),
      signal: AbortSignal.timeout(60),
    });
    if (answer.status === 201) return (await answer.json()).parcel;
    console.error(`${no}: the courier answered ${answer.status}`);
  }
  throw new Error(`No parcel for ${no} after ${ASKS} asks`);
}
