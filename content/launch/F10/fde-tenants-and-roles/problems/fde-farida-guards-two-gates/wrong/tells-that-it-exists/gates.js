import express from "express";
import { placesOf } from "./people.js";
import { add, find, remove } from "./register.js";

export const gates = express.Router();

const sortedPlaces = async (req) =>
  (await placesOf(req.person.id)).sort((a, b) => (a.society < b.society ? -1 : 1));

gates.get("/me", async (req, res) => {
  res.json({ person: req.person.id, places: await sortedPlaces(req) });
});

// The address names the society. The person's own list says whether, and as what.
gates.use("/s/:society", async (req, res, next) => {
  const places = await placesOf(req.person.id);
  req.place = places.find((place) => place.society === req.params.society);
  const known = (await find((v) => v.society === req.params.society)).length > 0;
  if (!req.place && known) return res.status(403).json({ error: "You do not work here" });
  if (!req.place) return res.status(404).json({ error: "No such society" });
  next();
});

gates.get("/s/:society/visits", async (req, res) => {
  res.json(await find((v) => v.society === req.place.society));
});

gates.post("/s/:society/visits", async (req, res) => {
  const { visitor, flat } = req.body ?? {};
  if (!visitor || !flat) return res.status(400).json({ error: "Who comes, and to which flat?" });
  res.status(201).json(await add({ society: req.place.society, visitor, flat, inside: true }));
});

gates.delete("/s/:society/visits/:id", async (req, res) => {
  if (req.place.role !== "supervisor") return res.status(403).json({ error: "Only a supervisor may do this" });
  const id = Number(req.params.id);
  const [visit] = await find((v) => v.society === req.place.society && v.id === id);
  if (!visit) return res.status(404).json({ error: "No such visit" });
  await remove(id);
  res.status(204).end();
});

gates.get("/inside", async (req, res) => {
  const places = await sortedPlaces(req);
  const visits = await find((v) => v.inside);
  res.json(
    places.map(({ society }) => ({ society, inside: visits.filter((v) => v.society === society).length })),
  );
});
