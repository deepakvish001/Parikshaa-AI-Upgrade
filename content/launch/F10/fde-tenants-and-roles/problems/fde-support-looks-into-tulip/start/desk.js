import express from "express";
import { now } from "./clock.js";
import { addVisit, isSociety, visitsOf } from "./register.js";

export const desk = express.Router();

// Support staff write the society into the address: /visits?society=lotus
function societyOf(req) {
  return req.person.kind === "support" ? req.query.society : req.person.society;
}

desk.get("/visits", (req, res) => {
  res.json(visitsOf(societyOf(req)));
});

desk.get("/visits/:id", (req, res) => {
  const visit = visitsOf(societyOf(req)).find((v) => v.id === Number(req.params.id));
  if (!visit) return res.status(404).json({ error: "No such visit" });
  res.json(visit);
});

desk.post("/visits", (req, res) => {
  res.status(201).json(addVisit(societyOf(req), req.body));
});

// POST /look-ins, GET /look-ins and POST /look-ins/:id/end are yours.
