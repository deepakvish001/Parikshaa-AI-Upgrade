import { all, change, find } from "./orders.js";
import { COURIER_URL } from "./outside.js";

const ASKS = 3;
const underWay = new Set();

async function bookParcel({ no, town }) {
  for (let n = 1; n <= ASKS; n += 1) {
    const answer = await fetch(`${COURIER_URL}/parcels`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ order: no, town }),
    });
    if (answer.status === 201) return (await answer.json()).parcel;
    console.error(`${no}: the courier answered ${answer.status}`);
  }
  throw new Error(`No parcel for ${no} after ${ASKS} asks`);
}

export async function sendParcel(no) {
  if (underWay.has(no) || find(no).parcel) return;
  underWay.add(no);
  try {
    change(no, { parcel: await bookParcel(find(no)) });
  } catch (error) {
    console.error(error.message);
  } finally {
    underWay.delete(no);
  }
}

export function catchUp() {
  for (const { no, paid, parcel } of all()) {
    if (paid && !parcel) sendParcel(no);
  }
}
