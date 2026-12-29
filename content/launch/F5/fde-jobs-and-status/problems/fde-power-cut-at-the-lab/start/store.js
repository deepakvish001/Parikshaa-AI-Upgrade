import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";

// The jobs on the disk of our server. save() has written them when it returns.
export function save(jobs) {
  writeFileSync("jobs.new.json", JSON.stringify(jobs));
  renameSync("jobs.new.json", "jobs.json");
}

export function load() {
  return existsSync("jobs.json") ? JSON.parse(readFileSync("jobs.json", "utf8")) : [];
}
