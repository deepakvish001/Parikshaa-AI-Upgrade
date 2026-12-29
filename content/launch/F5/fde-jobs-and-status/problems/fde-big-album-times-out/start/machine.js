import express from "express";

const printing = new Map();

// Prints a whole album, four photos on a sheet. At the lab it takes up to an hour.
export function printAlbum({ album, photos }) {
  return new Promise((resolve, reject) => printing.set(album, { photos, resolve, reject }));
}

// For trying out: plays the people at the machine.
export const machine = express.Router();

machine.post("/machine/out", (req, res) => {
  const { album, jam } = req.body;
  const print = printing.get(album);
  if (print === undefined) return res.status(404).json({ error: "Not on the machine" });
  printing.delete(album);
  if (jam) print.reject(new Error(jam));
  else print.resolve({ sheets: Math.ceil(print.photos / 4) });
  setTimeout(() => res.json({ album }), 20);
});
