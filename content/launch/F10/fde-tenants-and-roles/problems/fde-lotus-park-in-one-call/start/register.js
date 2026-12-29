import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { trouble } from "./trouble.js";

// Three tables, kept in register.json: societies, gates, people. No table refuses a double row.
const tables = existsSync("register.json")
  ? JSON.parse(readFileSync("register.json", "utf8"))
  : { societies: [], gates: [], people: [] };
const write = () => writeFileSync("register.json", JSON.stringify(tables));

// The rows of a table for which test(row) is true.
export async function rows(table, test) {
  await wait(5);
  return structuredClone(tables[table].filter(test));
}

export async function insert(table, row) {
  await wait(5);
  trouble("insert");
  tables[table].push(structuredClone(row));
  write();
}

// Writes these fields into every row for which test(row) is true.
export async function update(table, test, fields) {
  await wait(5);
  for (const row of tables[table].filter(test)) Object.assign(row, structuredClone(fields));
  write();
}

// The society as the outside sees it, or undefined. It reads from
//   societies {code, name, plan, state, sender}, gates {society, name}, people {society, name, phone, role}
export async function societyOf(code) {
  const [society] = await rows("societies", (row) => row.code === code);
  if (!society) return undefined;
  const { name, plan, state, sender = null } = society;
  const gates = (await rows("gates", (row) => row.society === code)).map((row) => row.name);
  const admins = (await rows("people", (row) => row.society === code && row.role === "admin")).map((row) => row.phone);
  return { code, name, plan, state, sender, gates, admins };
}
