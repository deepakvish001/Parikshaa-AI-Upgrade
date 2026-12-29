import express from "express";

const inside = [];
let choked = false;

// Prints one photo. The promise is kept when it has come out, and fails at a paper jam.
// More photos at one time than there are printers, and all of them choke: then nothing comes out any more.
export function print(photo) {
  return new Promise((resolve, reject) => {
    inside.push({ photo, resolve, reject });
    if (inside.length > Number(process.env.PRINTERS)) choked = true;
  });
}

const show = () => ({ inside: inside.map((p) => p.photo), choked });

// For trying out: plays the printers.
export const printers = express.Router();

printers.get("/printers", (req, res) => {
  res.json(show());
});

printers.post("/printers/out", (req, res) => {
  const place = inside.findIndex((p) => p.photo === req.body.photo);
  if (place === -1 || choked) return res.status(409).json({ error: "Nothing comes out", ...show() });
  const [{ resolve, reject }] = inside.splice(place, 1);
  if (req.body.jam) reject(new Error("Paper jam"));
  else resolve();
  setTimeout(() => res.json(show()), 20);
});
