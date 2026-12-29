import { readFileSync } from "node:fs";

const orders = JSON.parse(readFileSync("orders.json", "utf8"));

export const all = () => orders;
export const find = (no) => orders.find((order) => order.no === no);
export const change = (no, fields) => Object.assign(find(no), fields);
