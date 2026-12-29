import { readFileSync } from "node:fs";
import express from "express";
import { addToBook, readBook } from "./book.js";

const texts = JSON.parse(readFileSync("texts.json", "utf8")); // {"photo": {"version": 3, "text": "..."}, ...}

const app = express();
app.use(express.json());

app.get("/children/:child/answers", (req, res) => {
  res.json(readBook());
});

// The other three routes are yours.

app.listen(process.env.PORT, () => console.log("The book is open"));
