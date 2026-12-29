import express from "express";
import { line, parse } from "./csv.js";
import { addOrder, book, sizes } from "./orders.js";

const app = express();
app.use(express.json());
app.use(express.text({ type: "text/csv" }));
app.use(book);

const COLUMNS = ["photo", "size", "copies"];
const jobs = new Map();

function problemsOf([photo, size, copies]) {
  const problems = [];
  if (photo === "") problems.push("photo is empty");
  if (!sizes.includes(size)) problems.push(`size ${size} is not ours`);
  if (!/^\d+$/.test(copies) || Number(copies) < 1 || Number(copies) > 100) problems.push("copies must be 1 to 100");
  return problems;
}

async function run(job) {
  for (const { row, cells } of job.rows) {
    const problems = problemsOf(cells);
    if (problems.length === 0) {
      const [photo, size, copies] = cells;
      // The try holds one row: its failure is a line in the sheet, not the end of the job.
      try {
        await addOrder({ photo, size, copies: Number(copies) });
      } catch (err) {
        problems.push(err.message);
      }
    }
    if (problems.length === 0) job.taken += 1;
    else job.refused.push([row, ...cells, problems.join("; ")]);
  }
  job.state = "done";
}

const view = (job) => ({ id: job.id, state: job.state, rows: job.rows.length, taken: job.taken, refused: job.refused.length });

app.post("/imports", (req, res) => {
  const [heading, ...below] = parse(typeof req.body === "string" ? req.body : "");
  const missing = COLUMNS.filter((name) => !heading.includes(name));
  if (missing.length > 0) return res.status(400).json({ error: "Columns missing", missing });

  const places = COLUMNS.map((name) => heading.indexOf(name));
  // Number the rows first, and only then leave out the empty ones.
  const rows = below
    .map((cells, i) => ({ empty: cells.every((c) => c === ""), cells: places.map((p) => cells[p] ?? "") }))
    .filter((r) => !r.empty)
    .map((r, i) => ({ ...r, row: i + 2 }));
  const job = { id: jobs.size + 1, state: "working", rows, taken: 0, refused: [] };
  jobs.set(String(job.id), job);
  res.status(202).location(`/imports/${job.id}`).json(view(job));
  run(job);
});

function findJob(req, res, next) {
  req.job = jobs.get(req.params.id);
  if (req.job === undefined) return res.status(404).json({ error: "No such import" });
  next();
}

app.get("/imports/:id", findJob, ({ job }, res) => {
  res.json(view(job));
});

app.get("/imports/:id/refused.csv", findJob, ({ job }, res) => {
  const lines = [["row", ...COLUMNS, "problem"], ...job.refused].map(line);
  res.type("text/csv").send(lines.join("\n") + "\n");
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
