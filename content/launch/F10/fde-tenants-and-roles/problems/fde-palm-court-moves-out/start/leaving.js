import express from "express";
import { today } from "./clock.js";
import { listPhotos, removePhoto, removeRows, rows, update } from "./stores.js";

export const leaving = express.Router();

leaving.delete("/societies/:code", async (req, res) => {
  const { code } = req.params;
  const [society] = await rows("societies", (row) => row.code === code);
  if (!society) return res.status(404).json({ error: "No such society" });
  if (req.body?.confirm !== code) return res.status(400).json({ error: "Write the code once more" });

  await removeRows("visits", (row) => row.society === code);
  res.json({ society: code, deleted: true });
});

// GET /societies/:code/proof is yours too.
