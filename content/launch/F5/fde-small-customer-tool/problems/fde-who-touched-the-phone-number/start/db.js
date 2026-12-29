import { readFile, writeFile } from "node:fs/promises";

// {customers: [{id, name, phone, city}], changes: [{at, who, customer, field, from, to}]}
export const readDb = async () => JSON.parse(await readFile("db.json", "utf8"));

// changeDb((db) => { … }) reads all, lets your function change it, and saves all: one change after the other,
// and nothing at all if your function throws. It gives back what your function returns.
let last = Promise.resolve();
export function changeDb(work) {
  const mine = last.then(async () => {
    const db = await readDb();
    const result = work(db);
    await writeFile("db.json", JSON.stringify(db, null, 2));
    return result;
  });
  last = mine.catch(() => {});
  return mine;
}
