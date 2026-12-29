import { setTimeout as wait } from "node:timers/promises";

// The register of the bags. It is on another machine, so each call takes a little time.
const bags = new Map();

// The bag as it stood when you asked, or null.
export async function findBag(bag) {
  const found = bags.has(bag) ? structuredClone(bags.get(bag)) : null;
  await wait(60);
  return found;
}

// Adds a bag without results and resolves to true. If the bag is there already: false, and nothing changes.
export async function addBag(bag, camp) {
  await wait(20);
  if (bags.has(bag)) return false;
  bags.set(bag, { bag, camp, results: [] });
  return true;
}

// Adds one result to a bag. Rejects if the bag is not in the register.
export async function addResult(bag, { test, value }) {
  await wait(5);
  if (!bags.has(bag)) throw new Error(`No bag ${bag}`);
  bags.get(bag).results.push({ test, value });
}
