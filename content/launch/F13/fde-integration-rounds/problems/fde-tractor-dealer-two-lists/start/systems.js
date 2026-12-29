import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The two systems of the dealer. Each keeps its records in a file, so they stay after a restart.
// trouble.json says how many writes they refuse first: {"workshop": {"w-7": 1, "add": 2}}
const trouble = JSON.parse(readFileSync("trouble.json", "utf8"));
const FIELDS = ["name", "phone", "village"];

function system(side) {
  const file = `${side}.json`;
  const read = () => JSON.parse(readFileSync(file, "utf8"));
  const write = (records) => writeFileSync(file, JSON.stringify(records));
  const refuse = (what) => {
    if (!(trouble[side]?.[what] > 0)) return;
    trouble[side][what] -= 1;
    throw new Error(`${side} refuses ${what}`);
  };

  const put = (id, fields) => write(read().map((record) => (record.id === id ? { ...record, ...fields } : record)));
  function append({ name, phone, village }) {
    const records = read();
    const id = `${side[0]}-${Math.max(0, ...records.map((record) => Number(record.id.slice(2)))) + 1}`;
    write([...records, { id, name, phone, village }]);
    return id;
  }

  return {
    put,
    append,
    read,
    // These three are for your server.
    async list() {
      await wait(20);
      return read();
    },
    async change(id, fields) {
      await wait(20);
      refuse(id);
      const names = Object.keys(fields);
      if (names.length === 0 || !names.every((name) => FIELDS.includes(name) && typeof fields[name] === "string")) throw new Error("change: name, phone or village");
      if (!read().some((record) => record.id === id)) throw new Error(`${side} has no ${id}`);
      put(id, fields);
      console.log(`${side}: ${id} gets ${names.sort().join(", ")}`);
    },
    async add(fields) {
      await wait(20);
      refuse("add");
      const id = append(fields);
      console.log(`${side}: ${id} is new`);
      return id;
    },
  };
}

export const showroom = system("showroom");
export const workshop = system("workshop");

// For trying out: a person at one of the two counters looks, changes, adds.
export const desk = express.Router();
desk.use("/desk", express.json());
desk.param("side", (req, res, next, side) => {
  req.system = { showroom, workshop }[side];
  if (!req.system) return res.status(404).json({ error: "showroom or workshop" });
  next();
});
desk.get("/desk/:side", (req, res) => res.json(req.system.read()));
desk.post("/desk/:side", (req, res) => res.status(201).json({ id: req.system.append(req.body) }));
desk.patch("/desk/:side/:id", (req, res) => {
  req.system.put(req.params.id, req.body);
  res.json({ ok: true });
});
