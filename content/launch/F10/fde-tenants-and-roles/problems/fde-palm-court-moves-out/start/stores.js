import { existsSync, readFileSync, writeFileSync } from "node:fs";
import express from "express";
import { setTimeout as wait } from "node:timers/promises";

// Everything the install keeps, over a restart too. The file data.json is only the first filling.
const all = JSON.parse(readFileSync(existsSync("kept.json") ? "kept.json" : "data.json", "utf8"));
const write = () => writeFileSync("kept.json", JSON.stringify(all));
const trouble = { photos: null, hold: null };

// Tables: societies {code, name, state}, visits {id, society, visitor, flat},
// people {id, name, places: ["lotus", …]}, invoices {no, society, rupees, contact}.

// The rows of a table for which test(row) is true.
export async function rows(table, test) {
  await wait(5);
  return structuredClone(all[table].filter(test));
}

// Writes these fields, new ones too, into every row for which test(row) is true.
export async function update(table, test, fields) {
  await wait(5);
  for (const row of all[table].filter(test)) Object.assign(row, structuredClone(fields));
  write();
}

// Deletes every row for which test(row) is true.
export async function removeRows(table, test) {
  await wait(5);
  all[table] = all[table].filter((row) => !test(row));
  write();
}

// The photo store knows only names, like "lotus/gate-1.svg". It lists the names that begin with a text.
export async function listPhotos(beginning) {
  await wait(5);
  return all.photos.filter((name) => name.startsWith(beginning));
}

// Asks the photo store to delete one photo. A photo that is on hold stays, and the store does not say so.
export async function removePhoto(name) {
  await wait(5);
  if (trouble.photos === "fail") {
    trouble.photos = null;
    throw new Error("The photo store does not answer");
  }
  if (name !== trouble.hold) all.photos = all.photos.filter((one) => one !== name);
  write();
}

// In this practice copy: GET /stored shows visits, people, invoices and photos as they are kept.
// POST /trouble {"photos": "fail"} lets the next removePhoto fail; {"hold": "lotus/gate-1.svg"} puts a photo on hold.
export const storeDoor = express.Router();
storeDoor.get("/stored", (req, res) => {
  const { visits, people, invoices, photos } = all;
  res.json({ visits, people, invoices, photos });
});
storeDoor.post("/trouble", (req, res) => {
  Object.assign(trouble, req.body);
  res.status(204).end();
});
