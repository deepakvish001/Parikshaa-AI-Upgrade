import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The billing system. It takes a card and gives the number of the bill, or throws an error whose `code` says why not.
// It does not notice when a card comes twice: then there are two bills.
export async function sendToBilling(card) {
  console.log(`billing got ${card.id}`);
  await wait(60);
  const code = JSON.parse(readFileSync("billing.json", "utf8"))[card.id];
  if (code !== undefined) throw Object.assign(new Error(`billing refused ${card.id}`), { code });
  return `B-${card.id.slice(3)}`;
}

// What the front office can do about each code.
const WORDS = {
  BUSY: "Billing was busy. Send it again.",
  NO_GST: "The GST number is missing. Add it to the customer, then send again.",
};
export const adviceFor = (code) => WORDS[code] ?? `Please call support and say ${code}.`;
