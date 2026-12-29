import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The billing system: it makes the bill and sends it to the customer, each time it is asked. It throws if it is down.
export async function sendToBilling(bill) {
  console.log(`billing asked for ${bill.id}`);
  await wait(60);
  if (!JSON.parse(readFileSync("billing.json", "utf8")).up) throw new Error("billing is down");
  console.log(`customer got ${bill.id} with ${bill.discount}%`);
}
