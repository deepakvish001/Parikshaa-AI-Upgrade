import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The purchase office. closed.json says how many calls come before it opens.
let { callsBeforeItOpens } = JSON.parse(readFileSync("closed.json", "utf8"));
let made = 0;

// Makes an order and gives its number, "PO-1". It makes a new one for every call, also for the same request.
// Throws while the office is closed; then no order was made.
export async function placeOrder({ id, item, rupees }) {
  await wait(50);
  if (callsBeforeItOpens > 0) {
    callsBeforeItOpens -= 1;
    throw new Error("The purchase office is closed");
  }
  made += 1;
  console.log(`office: PO-${made} for ${id}, ${item}, Rs ${rupees}`);
  return `PO-${made}`;
}
