import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// A list of your own form, kept in a file. Reading and writing take 20 ms each.
export async function readNonces() {
  await wait(20);
  return existsSync("nonces.json") ? JSON.parse(readFileSync("nonces.json", "utf8")) : [];
}

export async function writeNonces(list) {
  await wait(20);
  writeFileSync("nonces.json", JSON.stringify(list));
}
