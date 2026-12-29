import { setTimeout as wait } from "node:timers/promises";

// What our server does with an event of the lab.
// Resolves to "done" or "ignored". Rejects with an Error when it could not be done.
export async function handle(event) {
  await wait(5);
  if (event.type !== "bag.cleared" && event.type !== "bag.rejected") return "ignored";
  const town = String(event.bag).slice(0, 2);
  if (!["PN", "SG", "MJ"].includes(town)) throw new Error(`No fridge for ${event.bag}`);
  return "done";
}
