import express from "express";
import { readBook, writeBook } from "./book.js";

const app = express();
app.use(express.json());

const isText = (value) => typeof value === "string" && value !== "";

app.post("/lab/events", (req, res) => {
  const { id, camp, bags } = req.body ?? {};
  if (!isText(id) || !isText(camp) || !Number.isInteger(bags) || bags < 1) {
    return res.status(400).json({ error: "An event needs an id, a camp and a number of bags" });
  }
  const book = readBook();
  if (book.seen.includes(id)) return res.status(409).json({ error: "Seen before" });
  {
    book.camps[camp] = (book.camps[camp] ?? 0) + bags;
    book.seen.push(id);
    writeBook(book);
  }
  res.json({ camp, total: book.camps[camp] });
});

app.get("/camps", (req, res) => {
  res.json(readBook().camps);
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
