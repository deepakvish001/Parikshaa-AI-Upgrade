import express from "express";
import { addReport, changeIncident, getIncident, getReport } from "./book.js";

export const incidents = express.Router();

const noIncident = (res) => res.status(404).json({ error: "No such incident" });

// What belongs to another society is, for this person, not there.
const isTheirs = (req, id) => (getIncident(id)?.society ?? req.person.society) !== req.person.society;
const ifMine = (req, record) => (record?.society === req.person.society ? record : undefined);
const myIncident = (req, id) => ifMine(req, getIncident(id));

incidents.get("/incidents/:id", (req, res) => {
  if (isTheirs(req, Number(req.params.id))) return res.status(403).json({ error: "Not your incident" });
  const incident = myIncident(req, Number(req.params.id));
  if (!incident) return noIncident(res);
  res.json(incident);
});

incidents.patch("/incidents/:id", (req, res) => {
  const incident = myIncident(req, Number(req.params.id));
  if (!incident) return noIncident(res);
  if (incident.state === "closed") return res.status(409).json({ error: "This incident is closed" });
  res.json(changeIncident(incident.id, { note: String(req.body?.note ?? "") }));
});

incidents.post("/incidents/:id/close", (req, res) => {
  const incident = myIncident(req, Number(req.params.id));
  if (!incident) return noIncident(res);
  if (incident.state === "closed") return res.status(409).json({ error: "This incident is closed" });
  res.json(changeIncident(incident.id, { state: "closed" }));
});

incidents.post("/reports", (req, res) => {
  const found = (req.body?.incidents ?? []).map((id) => myIncident(req, id));
  if (found.includes(undefined)) return noIncident(res);
  res.status(201).json(addReport({ society: req.person.society, incidents: found }));
});

incidents.get("/reports/:id", (req, res) => {
  const report = ifMine(req, getReport(Number(req.params.id)));
  if (!report) return res.status(404).json({ error: "No such report" });
  res.json(report);
});
