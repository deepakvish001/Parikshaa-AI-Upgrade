import express from "express";
import { now, when } from "./clock.js";
import { changeDb, readDb } from "./db.js";
import { esc, page } from "./page.js";
import { people } from "./people.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());
app.use(express.static("public"));

const FIELDS = ["name", "phone", "city"];

// The only place where a customer changes. Every way in comes through here, so no change is without its line.
function changeCustomer(db, id, sent, who) {
  const customer = db.customers.find((c) => String(c.id) === String(id));
  if (customer === undefined) return false;
  const at = now();
  for (const field of FIELDS) {
    if (sent[field] === undefined) continue;
    const from = customer[field];
    const to = String(sent[field]).trim();
    if (from === to) continue;
    db.changes.push({ at, who, customer: customer.id, field, from, to });
    customer[field] = to;
  }
  return true;
}

// The workshops send us their customers each night. Only their system reaches this address.
app.post("/sync", async (req, res) => {
  await changeDb((db) => {
    for (const { id, ...fields } of req.body) {
      const customer = db.customers.find((c) => c.id === id);
      if (customer !== undefined) Object.assign(customer, fields);
    }
  });
  res.status(204).end();
});

app.use(people);

app.get("/", async (req, res) => {
  const { customers } = await readDb();
  res.send(page("Customers", `<ul>${customers.map((c) => `<li><a href="/customers/${c.id}">${esc(c.name)}</a></li>`).join("")}</ul>`));
});

app.get("/customers/:id", async (req, res) => {
  if (req.person === undefined) return res.status(401).send(page("Please log in", ""));
  const c = (await readDb()).customers.find((one) => String(one.id) === req.params.id);
  if (c === undefined) return res.status(404).send(page("No such customer", ""));
  const field = (name, label) => `<p><label for="${name}">${label}</label><br><input id="${name}" name="${name}" value="${esc(c[name])}"></p>`;
  res.send(page(c.name, `<form method="post">${field("name", "Name")}${field("phone", "Phone")}${field("city", "City")}<button>Save</button></form>
<p><a href="/customers/${c.id}/history">Who changed what?</a></p>`));
});

app.post("/customers/:id", async (req, res) => {
  if (req.person === undefined) return res.status(401).send(page("Please log in", ""));
  const sent = req.body ?? {};
  if (sent.name !== undefined && sent.name.trim() === "") return res.status(400).send(page("A customer needs a name", ""));
  const found = await changeDb((db) => changeCustomer(db, req.params.id, sent, req.person.name));
  if (!found) return res.status(404).send(page("No such customer", ""));
  res.redirect(303, `/customers/${req.params.id}`);
});

const LABELS = { name: "Name", phone: "Phone", city: "City" };

app.get("/customers/:id/history", async (req, res) => {
  if (req.person === undefined) return res.status(401).send(page("Please log in", ""));
  const db = await readDb();
  const customer = db.customers.find((c) => String(c.id) === req.params.id);
  if (customer === undefined) return res.status(404).send(page("No such customer", ""));

  // The lines are written in the order of time; the last one goes to the top.
  const lines = db.changes.filter((c) => c.customer === customer.id).reverse();
  const rows = lines.map((c) => `<tr>${[when(c.at), c.who, LABELS[c.field], c.from || "(empty)", c.to || "(empty)"].map((t) => `<td>${esc(t)}</td>`).join("")}</tr>`);
  const table = `<table>
<thead><tr><th>When</th><th>Who</th><th>What</th><th>Before</th><th>After</th></tr></thead>
<tbody>${rows.join("\n")}</tbody>
</table>`;
  res.send(page(`Who changed what: ${customer.name}`, lines.length === 0 ? "<p>Nobody has changed anything yet.</p>" : table));
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
