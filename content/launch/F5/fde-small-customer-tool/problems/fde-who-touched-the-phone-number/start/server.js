import express from "express";
import { now, when } from "./clock.js";
import { changeDb, readDb } from "./db.js";
import { esc, page } from "./page.js";
import { people } from "./people.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());
app.use(express.static("public"));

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
  const { name, phone, city } = req.body ?? {};
  if (name !== undefined && name.trim() === "") return res.status(400).send(page("A customer needs a name", ""));
  const found = await changeDb((db) => {
    const customer = db.customers.find((c) => String(c.id) === req.params.id);
    if (customer !== undefined) Object.assign(customer, { name, phone, city });
    return customer !== undefined;
  });
  if (!found) return res.status(404).send(page("No such customer", ""));
  res.redirect(303, `/customers/${req.params.id}`);
});

// GET /customers/:id/history is yours.

app.listen(process.env.PORT, () => console.log("The front office is open"));
