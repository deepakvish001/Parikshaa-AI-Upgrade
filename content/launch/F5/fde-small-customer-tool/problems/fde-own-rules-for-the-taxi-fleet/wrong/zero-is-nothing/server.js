import express from "express";
import { readDefaults, readFleet, writeDefaults, writeOwn } from "./fleets.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());
app.use(express.static("public"));

// Head office sends {"creditDays": 15}, for everyone who has no rule of their own.
app.post("/defaults", (req, res) => {
  writeDefaults({ ...readDefaults(), ...req.body });
  res.status(204).end();
});

// Every address below a fleet needs the fleet.
app.param("id", (req, res, next, id) => {
  req.fleet = readFleet(id);
  if (req.fleet === undefined) return res.status(404).send(page("No such fleet", "<p>There is no such fleet.</p>"));
  next();
});

// Worked out at each reading: own rule first, else the one for everyone.
app.get("/fleets/:id/rules", (req, res) => {
  const { key, ...own } = req.fleet.own;
  const all = readDefaults();
  res.json({ creditDays: own.creditDays || all.creditDays, discount: own.discount || all.discount, sms: own.sms ?? all.sms, hasKey: key !== undefined });
});

// `typed` holds the texts in the fields: "" is "as for everyone".
function settingsPage(message, id, fleet, typed) {
  const all = readDefaults();
  const number = (name, label) => `<p><label for="${name}">${label}</label><br>
<input id="${name}" name="${name}" inputmode="numeric" value="${esc(typed[name])}"> For everyone: ${all[name]}</p>`;
  const option = (value, words) => `<option value="${value}"${typed.sms === value ? " selected" : ""}>${words}</option>`;
  return page(`Rules for ${fleet.name}`, `${message}
<form method="post" action="/fleets/${encodeURIComponent(id)}/settings">
${number("creditDays", "Credit days")}
${number("discount", "Discount, %")}
<p><label for="sms">SMS to the driver</label><br>
<select id="sms" name="sms">${option("", "As for everyone")}${option("yes", "Yes")}${option("no", "No")}</select> For everyone: ${all.sms ? "yes" : "no"}</p>
<p><label for="key">Key of their system</label><br>
<input id="key" name="key" type="password" autocomplete="off"> ${fleet.own.key === undefined ? "No key yet." : "A key is saved. Leave this empty to keep it."}</p>
<button>Save</button>
</form>`);
}

app.get("/fleets/:id/settings", (req, res) => {
  const { creditDays = "", discount = "", sms } = req.fleet.own;
  const typed = { creditDays, discount, sms: sms === undefined ? "" : sms ? "yes" : "no" };
  const message = req.query.saved === undefined ? "" : `<p role="status">Saved for ${esc(req.fleet.name)}.</p>`;
  res.send(settingsPage(message, req.params.id, req.fleet, typed));
});

const LIMITS = { creditDays: ["Credit days", 90], discount: ["Discount", 40] };

app.post("/fleets/:id/settings", (req, res) => {
  const { id } = req.params;
  const typed = Object.fromEntries(["creditDays", "discount", "sms", "key"].map((name) => [name, String(req.body?.[name] ?? "").trim()]));

  const own = {};
  const wrong = [];
  for (const [name, [label, most]] of Object.entries(LIMITS)) {
    if (typed[name] === "") continue; // as for everyone: nothing of their own is kept
    if (/^\d+$/.test(typed[name]) && Number(typed[name]) <= most) own[name] = Number(typed[name]);
    else wrong.push(`${label}: a whole number from 0 to ${most}.`);
  }
  if (typed.sms !== "") own.sms = typed.sms === "yes";
  const key = typed.key === "" ? req.fleet.own.key : typed.key;
  if (key !== undefined) own.key = key;

  if (wrong.length > 0) return res.status(400).send(settingsPage(`<p role="alert">${wrong.join(" ")}</p>`, id, req.fleet, typed));
  writeOwn(id, own);
  res.redirect(303, `/fleets/${encodeURIComponent(id)}/settings?saved=1`);
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
