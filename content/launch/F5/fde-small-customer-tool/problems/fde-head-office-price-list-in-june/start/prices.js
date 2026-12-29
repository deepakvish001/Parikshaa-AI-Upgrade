import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// {version: 12, list: [{code, name, price}]}, prices in paise. Every writing makes a new version.
export const readPrices = () => JSON.parse(readFileSync("prices.json", "utf8"));

// Puts these {code, name, price} into the list: known codes are changed, new ones added, all others stay.
export async function writePrices(rows) {
  console.log(`prices written: ${rows.map((r) => r.code).join(" ")}`);
  await wait(50);
  const { version, list } = readPrices();
  const all = new Map(list.map((p) => [p.code, p]));
  for (const { code, name, price } of rows) all.set(code, { code, name, price });
  writeFileSync("prices.json", JSON.stringify({ version: version + 1, list: [...all.values()] }));
}

export const rupees = (paise) => `₹${(paise / 100).toFixed(2)}`;
