import { readFileSync } from "node:fs";
import express from "express";
import { sendMail } from "./mailer.js";

const rules = JSON.parse(readFileSync("rules.json", "utf8")); // the first that fits, wins
const teams = JSON.parse(readFileSync("teams.json", "utf8")); // {"billing": ["Asha", "Bilal"], ...}

const tickets = new Map(); // "NW-1001" -> the ticket, in the order in which they came
const seen = new Map(); // mail id -> the ticket's number that we answered, or null

const openOnes = () => [...tickets.values()].filter((t) => t.open);
const hasWord = (text, word) => new RegExp(`\\b${word}\\b`, "i").test(text);

function teamFor({ subject, text }) {
  const rule = rules.find(({ words }) => words.some((word) => hasWord(subject, word) || hasWord(text, word)));
  return rule?.team ?? "front";
}

function personFor(team) {
  const load = (person) => [...tickets.values()].filter((t) => t.person === person).length;
  return teams[team].reduce((best, person) => (load(person) < load(best) ? person : best));
}

// The ticket that this mail belongs to. The number alone proves nothing: the sender must be the same.
function ticketOf({ from, subject }) {
  const ticket = tickets.get(subject.match(/\[(NW-\d+)\]/)?.[1]);
  return ticket?.from.toLowerCase() === from.toLowerCase() ? ticket : undefined;
}

const app = express();
app.use(express.json());

app.post("/mails", async (req, res) => {
  const mail = req.body;
  if (seen.has(mail.id)) return res.json({ ticket: seen.get(mail.id) });
  if (mail.auto) {
    seen.set(mail.id, null);
    return res.json({ ticket: null });
  }

  const old = ticketOf(mail);
  if (old) {
    seen.set(mail.id, old.ticket);
    old.mails.push(mail.id);
    old.open = true;
    return res.json({ ticket: old.ticket });
  }

  const team = teamFor(mail);
  const { from, subject } = mail;
  const ticket = { ticket: `NW-${1001 + tickets.size}`, team, person: personFor(team), from, subject, open: true, mails: [mail.id] };
  tickets.set(ticket.ticket, ticket);
  seen.set(mail.id, ticket.ticket); // before the await: the same mail may come again meanwhile
  await sendMail({ to: from, subject: `[${ticket.ticket}] ${subject}`, text: `${ticket.person} looks after this. Please keep the number in the subject.` });
  res.json({ ticket: ticket.ticket });
});

app.param("ticket", (req, res, next, number) => {
  req.ticket = tickets.get(number);
  if (!req.ticket) return res.status(404).json({ error: "No such ticket" });
  next();
});

app.get("/tickets/:ticket", (req, res) => res.json(req.ticket));

app.post("/tickets/:ticket/close", (req, res) => {
  req.ticket.open = false;
  res.json(req.ticket);
});

app.get("/teams/:team", (req, res) => {
  if (!Object.hasOwn(teams, req.params.team)) return res.status(404).json({ error: "No such team" });
  res.json(openOnes().filter((t) => t.team === req.params.team));
});

app.listen(process.env.PORT, () => console.log("The mailbox is open"));
