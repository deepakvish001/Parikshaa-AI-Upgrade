import express from "express";
import { line, parse } from "./csv.js";
import { addOrder, book, sizes } from "./orders.js";

const app = express();
app.use(express.json());
app.use(express.text({ type: "text/csv" }));
app.use(book);

app.post("/imports", async (req, res) => {
  const [heading, ...rows] = parse(req.body);
  for (const [photo, size, copies] of rows) {
    if (!sizes.includes(size)) return res.status(400).json({ error: "Wrong size" });
    await addOrder({ photo, size, copies: Number(copies) });
  }
  res.status(201).json({ rows: rows.length });
});

// GET /imports/:id and GET /imports/:id/refused.csv are yours too.

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
