import express from "express";
import { load, save } from "./memory.js";
import { desk, showroom, workshop } from "./systems.js";

const FIELDS = ["name", "phone", "village"];
// Who wins when both have changed a field. No name here: a person decides.
const WINNER = { phone: "workshop", village: "showroom" };

const fieldsOf = ({ name, phone, village }) => ({ name, phone, village });

// Compares one farmer on both sides with the base of the pair. It writes nothing.
function compare(a, b, base) {
  const plan = { agreed: {}, toShowroom: {}, toWorkshop: {}, open: [] };
  for (const field of FIELDS) {
    if (a[field] === b[field]) plan.agreed[field] = a[field];
    else if (a[field] === base[field]) plan.toShowroom[field] = b[field];
    else if (b[field] === base[field]) plan.toWorkshop[field] = a[field];
    else if (WINNER[field] === "workshop") plan.toShowroom[field] = b[field];
    else if (WINNER[field] === "showroom") plan.toWorkshop[field] = a[field];
    else plan.open.push(field);
  }
  return plan;
}

async function sync() {
  const memory = load();
  const count = { added: 0, changed: 0, conflicts: 0, failed: 0 };
  const [inShowroom, inWorkshop] = await Promise.all([showroom.list(), workshop.list()]);

  // Runs one write. True if the system took it.
  async function took(kind, write) {
    try {
      await write();
      count[kind] += 1;
      return true;
    } catch {
      count.failed += 1; // the difference stays, and the next sync finds it again
      return false;
    }
  }

  // 1. Everybody gets a pair: by the same phone, or by being added to the other side.
  const alone = (side, records) => records.filter((record) => !memory.pairs.some((pair) => pair[side] === record.id));
  for (const a of alone("showroom", inShowroom)) {
    const b = alone("workshop", inWorkshop).find((record) => record.phone === a.phone);
    if (b) memory.pairs.push({ showroom: a.id, workshop: b.id, base: {} });
    else await took("added", async () => memory.pairs.push({ showroom: a.id, workshop: await workshop.add(fieldsOf(a)), base: fieldsOf(a) }));
    save(memory);
  }
  for (const b of alone("workshop", inWorkshop)) {
    await took("added", async () => memory.pairs.push({ showroom: await showroom.add(fieldsOf(b)), workshop: b.id, base: fieldsOf(b) }));
    save(memory);
  }

  // 2. Every pair is compared. Those added just now are alike and not in the lists that we read.
  memory.conflicts = [];
  for (const pair of memory.pairs) {
    const a = inShowroom.find((record) => record.id === pair.showroom);
    const b = inWorkshop.find((record) => record.id === pair.workshop);
    if (!a || !b) continue;
    const { agreed, toShowroom, toWorkshop, open } = compare(a, b, pair.base);
    Object.assign(pair.base, agreed);
    for (const [system, id, fields] of [[showroom, a.id, toShowroom], [workshop, b.id, toWorkshop]]) {
      if (Object.keys(fields).length === 0) continue;
      const done = await took("changed", () => system.change(id, fields));
      if (done) Object.assign(pair.base, fields); // only now do both sides hold it
    }
    for (const field of open) pair.base[field] = a[field];
    for (const field of open) memory.conflicts.push({ id: a.id, field, showroom: a[field], workshop: b[field] });
    save(memory);
  }
  count.conflicts = memory.conflicts.length;
  save(memory);
  return count;
}

// A sync and a decision both read, write and save: one after the other.
let last = Promise.resolve();
const inTurn = (work) => {
  const mine = last.then(work);
  last = mine.catch(() => {});
  return mine;
};

const app = express();
app.use(desk);
app.use(express.json());

app.post("/sync", async (req, res) => {
  res.json(await inTurn(sync));
});

app.get("/conflicts", (req, res) => {
  res.json(load().conflicts);
});

app.post("/conflicts/:id", async (req, res) => {
  const take = req.body?.take;
  if (take !== "showroom" && take !== "workshop") return res.status(400).json({ error: "Take showroom or workshop" });
  await inTurn(async () => {
    const memory = load();
    const conflict = memory.conflicts.find((one) => one.id === req.params.id);
    if (!conflict) return res.status(404).json({ error: "No such conflict" });
    const pair = memory.pairs.find((one) => one.showroom === conflict.id);
    const name = conflict[take];
    try {
      if (take === "workshop") await showroom.change(pair.showroom, { name });
      else await workshop.change(pair.workshop, { name });
    } catch {
      return res.status(502).json({ error: "The other system did not take the name" });
    }
    pair.base.name = name;
    memory.conflicts = memory.conflicts.filter((one) => one !== conflict);
    save(memory);
    res.json({ name });
  });
});

app.listen(process.env.PORT, () => console.log("Between the two counters"));
