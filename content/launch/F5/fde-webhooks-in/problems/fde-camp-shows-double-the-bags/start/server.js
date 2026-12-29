import express from "express";
import { readBook, writeBook } from "./book.js";

const app = express();
app.use(express.json());

app.post("/lab/events", (req, res) => {
  const { id, camp, bags } = req.body;
  const book = readBook();
  book.camps[camp] = (book.camps[camp] ?? 0) + bags;
  writeBook(book);
  res.json({ camp, total: book.camps[camp] });
});

app.get("/camps", (req, res) => {
  res.json(readBook().camps);
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
