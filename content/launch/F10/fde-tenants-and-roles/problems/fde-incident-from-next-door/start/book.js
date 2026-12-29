import { readFileSync } from "node:fs";

// The incident book of all societies, and the reports made from it. Ids are 1, 2, 3… for the whole install.
const incidents = new Map(JSON.parse(readFileSync("incidents.json", "utf8")).map((one) => [one.id, one]));
const reports = new Map();

// The incident with this id (a number), whichever society it belongs to, or undefined.
export function getIncident(id) {
  const found = incidents.get(id);
  return found && { ...found };
}

// Writes these fields into the incident and returns it.
export function changeIncident(id, fields) {
  Object.assign(incidents.get(id), fields);
  return getIncident(id);
}

// Keeps a report, gives it an id and returns it.
export function addReport(report) {
  const made = { id: reports.size + 1, ...report };
  reports.set(made.id, made);
  return { ...made };
}

export function getReport(id) {
  const found = reports.get(id);
  return found && { ...found };
}
