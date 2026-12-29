import { readFileSync } from "node:fs";
import express from "express";

const banks = JSON.parse(readFileSync("banks.json", "utf8"));
const kept = new Map(banks.map((b) => [b.bank, []])); // bank → its events, oldest first

const app = express();
app.use(express.json());

app.post("/lab/:key/events", (req, res) => {
  const bank = banks.find((b) => b.key === req.params.key);
  if (bank === undefined) return res.status(404).json({ error: "No such address" });
  if (!bank.open) return res.status(410).json({ error: "This address is closed" });
  const { id, type, bag } = req.body;
  const known = [...kept.values()].flat().some((e) => e.id === id);
  if (!known) kept.get(bank.bank).push({ id, type, bag });
  res.json({ received: true });
});

app.get("/banks/:bank/events", (req, res) => {
  const events = kept.get(req.params.bank);
  if (events === undefined) return res.status(404).json({ error: "No such bank" });
  res.json(events);
});

app.listen(process.env.PORT, () => console.log(`Ready for ${banks.length} blood banks`));
