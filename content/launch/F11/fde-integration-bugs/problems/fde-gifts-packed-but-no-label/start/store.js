import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The shop's store. A gift is read whole and written whole; each takes a moment.
const gifts = new Map(JSON.parse(readFileSync("gifts.json", "utf8")).map((gift) => [gift.no, gift]));

export async function read(no) {
  await wait(20);
  return structuredClone(gifts.get(no));
}

export async function write(gift) {
  await wait(20);
  gifts.set(gift.no, structuredClone(gift));
}
