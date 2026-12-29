import { writeFileSync } from "node:fs";
import express from "express";
import { sendToBilling } from "./billing.js";
import { allBills, getBill, rupees, updateBill } from "./bills.js";
import { esc, page } from "./page.js";
import { nameOf, people } from "./people.js";

const app = express();
app.use(express.urlencoded());
app.use(express.static("public"));
app.use(people);

app.get("/", (req, res) => res.send(page(`Good morning, ${req.person?.name ?? "please log in"}`, `<p><a href="/held">Discounts that wait</a></p>`)));

app.get("/api/bills/:id", (req, res) => res.json(getBill(req.params.id) ?? null));

// The front office may still change the discount of a held bill: discount=40.
app.post("/bills/:id/discount", (req, res) => {
  if (getBill(req.params.id)?.state !== "held") return res.status(409).end();
  updateBill(req.params.id, { discount: Number(req.body.discount) });
  res.status(204).end();
});

// For a trial: POST /billing/down, and POST /billing/up.
app.post("/billing/:how", (req, res) => {
  writeFileSync("billing.json", JSON.stringify({ up: req.params.how === "up" }));
  res.status(204).end();
});

const refuse = (res, status, words) => res.status(status).send(page("Not done", `<p role="alert">${esc(words)}</p><p><a href="/held">Back to the list</a></p>`));

// The page and both decisions stand behind this.
app.use("/held", (req, res, next) => {
  if (req.person === undefined) return refuse(res, 401, "Please log in.");
  if (req.person.role !== "manager") return refuse(res, 403, "Only a manager decides on discounts.");
  next();
});

function row(bill, person) {
  const at = `/held/${encodeURIComponent(bill.id)}`;
  const id = esc(bill.id);
  const decide = bill.askedBy === person.id
    ? "You asked for this yourself."
    : `<form method="post" action="${at}/approve"><input type="hidden" name="discount" value="${bill.discount}"><button>Approve ${id}</button></form>
<form method="post" action="${at}/reject"><label for="r-${id}">Reason, ${id}</label> <input id="r-${id}" name="reason"> <button>Reject ${id}</button></form>`;
  const cells = [bill.id, bill.customer, rupees(bill.paise), `${bill.discount}%`, nameOf(bill.askedBy)];
  return `<tr>${cells.map((t) => `<td>${esc(t)}</td>`).join("")}<td>${decide}</td></tr>`;
}

app.get("/held", (req, res) => {
  const held = allBills().filter((b) => b.state === "held");
  res.send(page("Discounts that wait", held.length === 0 ? "<p>Nothing is waiting.</p>" : `<table>
<thead><tr><th>Bill</th><th>Customer</th><th>Amount</th><th>Discount</th><th>Asked by</th><th>Decision</th></tr></thead>
<tbody>${held.map((b) => row(b, req.person)).join("\n")}</tbody>
</table>`));
});

// What holds for both decisions. The page hides the buttons; this is what keeps people out.
function decidable(req, res, next) {
  const bill = getBill(req.params.id);
  if (bill === undefined) return refuse(res, 404, "There is no such bill.");
  if (bill.askedBy === req.person.id) return refuse(res, 403, "You asked for this discount yourself. Another manager has to decide.");
  if (bill.state !== "held") return refuse(res, 409, `${nameOf(bill.decidedBy)} has decided on ${bill.id} already.`);
  req.bill = bill;
  next();
}

app.post("/held/:id/approve", decidable, async (req, res) => {
  const { bill, person } = req;
  if (req.body?.discount !== String(bill.discount)) return refuse(res, 409, `The discount of ${bill.id} is ${bill.discount}% now. Please look at it again.`);

  // Taken before the first await: from here on nobody else finds it held.
  updateBill(bill.id, { state: "sending", decidedBy: person.id });
  try {
    await sendToBilling(bill);
  } catch (error) {
    console.error(error);
    updateBill(bill.id, { state: "held", decidedBy: null });
    return refuse(res, 502, `Billing did not take ${bill.id}. It is still waiting; please approve it again later.`);
  }
  updateBill(bill.id, { state: "approved" });
  res.redirect(303, "/held");
});

app.post("/held/:id/reject", decidable, (req, res) => {
  const reason = String(req.body?.reason ?? "").trim();
  if (reason === "") return refuse(res, 400, "The front office needs a reason for the customer.");
  updateBill(req.bill.id, { state: "rejected", decidedBy: req.person.id, reason });
  res.redirect(303, "/held");
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
