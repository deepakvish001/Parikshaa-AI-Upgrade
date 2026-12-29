import { readFileSync } from "node:fs";
import express from "express";
import { addToBook, readBook } from "./book.js";

const texts = JSON.parse(readFileSync("texts.json", "utf8")); // {"photo": {"version": 3, "text": "..."}, ...}
const isPurpose = (purpose) => typeof purpose === "string" && Object.hasOwn(texts, purpose);

// The one place that knows the rule.
function standing(child, purpose) {
  const last = readBook().findLast((e) => e.child === child && e.purpose === purpose);
  if (!last) return { may: false, why: "never asked" };
  if (last.answer === "no") return { may: false, why: "said no" };
  if (last.version !== texts[purpose].version) return { may: false, why: "said yes to an old text" };
  return { may: true, why: "said yes" };
}

const app = express();
app.use(express.json());

app.post("/children/:child/answers", (req, res) => {
  const { purpose, answer, version, by } = req.body ?? {};
  if (!isPurpose(purpose)) return res.status(400).json({ error: "We do not ask for this purpose" });
  if (answer !== "yes" && answer !== "no") return res.status(400).json({ error: "The answer is yes or no" });
  if (!Number.isInteger(version)) return res.status(400).json({ error: "Which version of the text?" });
  if (typeof by !== "string" || by.trim() === "") return res.status(400).json({ error: "Who gave this answer?" });

  // Only a yes needs the present text. A no is always welcome.
  const present = texts[purpose].version;
  if (answer === "yes" && version !== present) {
    return res.status(409).json({ error: "The text has changed", version: present });
  }
  res.status(201).json(addToBook({ child: req.params.child, purpose, answer, version, by }));
});

app.get("/children/:child/answers", (req, res) => {
  res.json(readBook().filter((e) => e.child === req.params.child));
});

app.get("/children/:child/may", (req, res) => {
  const { purpose } = req.query;
  if (!isPurpose(purpose)) return res.status(400).json({ error: "We do not ask for this purpose" });
  res.json(standing(req.params.child, purpose));
});

app.get("/lists/:purpose", (req, res) => {
  const { purpose } = req.params;
  if (!isPurpose(purpose)) return res.status(400).json({ error: "We do not ask for this purpose" });
  const everyone = [...new Set(readBook().map((e) => e.child))].sort();
  res.json({ purpose, children: everyone.filter((child) => readBook().some((e) => e.child === child && e.purpose === purpose && e.answer === "yes" && e.version === texts[purpose].version)) });
});

app.listen(process.env.PORT, () => console.log("The book is open"));
