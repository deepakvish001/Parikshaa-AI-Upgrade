import { readFileSync, writeFileSync } from "node:fs";

// {id, customer, paise, discount, askedBy, state, decidedBy, reason}. askedBy and decidedBy are the id of a person;
// state is "held", "approved" or "rejected". You may add states of your own for the time in between.
const bills = JSON.parse(readFileSync("bills.json", "utf8"));

export const allBills = () => structuredClone(bills);
export const getBill = (id) => structuredClone(bills.find((b) => b.id === id)); // undefined, if there is none

// updateBill("B-31", { state: "approved" }) changes these fields at once and keeps them on the disk.
export function updateBill(id, fields) {
  Object.assign(bills.find((b) => b.id === id), fields);
  writeFileSync("bills.json", JSON.stringify(bills));
}

export const rupees = (paise) => `₹${(paise / 100).toFixed(2)}`;
