import { existsSync, readFileSync, writeFileSync } from "node:fs";

// Our orders. They are kept in a file, so a restart does not lose them.
const FILE = "orders-kept.json";
const orders = JSON.parse(readFileSync(existsSync(FILE) ? FILE : "orders.json", "utf8"));

export const all = () => structuredClone(orders);
export const find = (no) => structuredClone(orders.find((order) => order.no === no));

export function change(no, fields) {
  Object.assign(orders.find((order) => order.no === no), fields);
  writeFileSync(FILE, JSON.stringify(orders, null, 1));
}
