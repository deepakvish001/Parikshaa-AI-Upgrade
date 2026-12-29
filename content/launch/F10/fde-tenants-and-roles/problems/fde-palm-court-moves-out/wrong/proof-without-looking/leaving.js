import express from "express";
import { today } from "./clock.js";
import { listPhotos, removePhoto, removeRows, rows, update } from "./stores.js";

export const leaving = express.Router();

const DAY = 86_400_000;
const BACKUP_DAYS = 30;
const daysAfter = (day, n) => new Date(Date.parse(day) + n * DAY).toISOString().slice(0, 10);

// What is there of this society, asked from the stores at this moment.
async function lookFor(code) {
  return {
    visits: (await rows("visits", (row) => row.society === code)).length,
    photos: (await listPhotos(`${code}/`)).length,
    people: (await rows("people", (row) => row.places.includes(code))).length,
  };
}

async function deleteAll(code) {
  await removeRows("visits", (row) => row.society === code);
  for (const name of await listPhotos(`${code}/`)) await removePhoto(name);
  for (const { id, places } of await rows("people", (row) => row.places.includes(code))) {
    const others = places.filter((place) => place !== code);
    if (others.length === 0) await removeRows("people", (row) => row.id === id);
    else await update("people", (row) => row.id === id, { places: others });
  }
  await update("invoices", (row) => row.society === code, { contact: null });
}

leaving.delete("/societies/:code", async (req, res) => {
  const { code } = req.params;
  const isThis = (row) => row.code === code;
  const [society] = await rows("societies", isThis);
  if (!society) return res.status(404).json({ error: "No such society" });
  if (req.body?.confirm !== code) return res.status(400).json({ error: "Write the code once more" });
  if (society.proof) return res.json(society.proof);

  let left;
  try {
    await update("societies", isThis, { state: "leaving" }); // first the door is shut, then we count
    const found = society.found ?? (await lookFor(code));
    await update("societies", isThis, { found });
    await deleteAll(code);
    left = { visits: 0, photos: 0, people: 0 };
    if (Object.values(left).every((n) => n === 0)) {
      const kept = { invoices: (await rows("invoices", (row) => row.society === code)).length };
      const proof = { society: code, found, left, kept, doneOn: today(), backupsGoneOn: daysAfter(today(), BACKUP_DAYS) };
      await update("societies", isThis, { state: "gone", proof });
      return res.json(proof);
    }
  } catch (error) {
    console.error(error);
  }
  res.status(502).json({ error: "Not everything is deleted. Send the same call again", left });
});

leaving.get("/societies/:code/proof", async (req, res) => {
  const [society] = await rows("societies", (row) => row.code === req.params.code);
  if (!society?.proof) return res.status(404).json({ error: "No proof yet" });
  res.json(society.proof);
});
