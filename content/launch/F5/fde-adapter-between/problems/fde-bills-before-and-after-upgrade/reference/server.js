import { readFileSync } from "node:fs";
import express from "express";
import { BILLING_URL } from "./billing.js";

const cinemas = JSON.parse(readFileSync("cinemas.json", "utf8"));

// "28/12/2026 19:40" on a clock in India.
function indianTime(text) {
  const [, day, month, year, time] = text.match(/^(\d\d)\/(\d\d)\/(\d{4}) (\d\d:\d\d)$/);
  return new Date(`${year}-${month}-${day}T${time}:00+05:30`).toISOString();
}

const fromOld = (cinema, bill) => ({
  cinema,
  no: Number(bill.BILLNO),
  at: indianTime(bill.DT),
  paise: Math.round(Number(bill.AMT) * 100),
  lines: bill.ITEMS.split(";").map((piece) => {
    const [code, count = "1"] = piece.split("*");
    return { code, count: Number(count) };
  }),
  cancelled: bill.CANC === "Y",
});

const fromTwo = (cinema, bill) => ({
  cinema,
  no: bill.no,
  at: new Date(bill.at).toISOString(),
  paise: bill.paise,
  lines: bill.lines.map((line) => ({ code: line.code, count: line.n })),
  cancelled: bill.state === "void",
});

// The answer itself says which version it is. Beyond this function there is one shape only.
function toOurs(cinema, answer) {
  if (Array.isArray(answer)) return answer.map((bill) => fromOld(cinema, bill));
  if (answer.v === 2) return answer.bills.map((bill) => fromTwo(cinema, bill));
  return null;
}

const newestFirst = (a, b) => b.at.localeCompare(a.at);

async function billsOf(cinema) {
  const answer = await fetch(`${BILLING_URL}/${cinema}/bills`);
  return toOurs(cinema, await answer.json());
}

const app = express();

app.get("/cinemas/:code/bills", async (req, res) => {
  const cinema = req.params.code;
  if (!cinemas.includes(cinema)) return res.status(404).json({ error: "No such cinema" });
  const bills = await billsOf(cinema);
  if (!bills) return res.status(502).json({ error: `The billing of ${cinema} has a version we cannot read` });
  res.json(bills.sort(newestFirst));
});

app.get("/bills", async (req, res) => {
  const all = await Promise.all(cinemas.map(billsOf));
  res.json({
    bills: all.flatMap((bills) => bills ?? []).sort(newestFirst),
    notRead: cinemas.filter((_, i) => all[i] === null),
  });
});

app.listen(process.env.PORT, () => console.log(`Bills of ${cinemas.length} cinemas`));
