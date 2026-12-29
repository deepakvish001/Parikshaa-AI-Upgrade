**In `server.js`, record who changed what of a customer.** Mend the two routes that change one, `POST /customers/:id` and `POST /sync`, and write `GET /customers/:id/history`.

Mrs. Kulkarni's SMS "please bring ₹14,300" went to a stranger: her phone number in the tool is wrong. Nobody says they changed it, and the tool cannot tell.

**Each change leaves a line** in `changes` of `db.js`:

```json
{"at": "2026-12-29T10:35:00.000Z", "who": "Leena Pawar", "customer": 71, "field": "phone", "from": "9822041177", "to": "9822041171"}
```

- One line for each of `name`, `phone` and `city` that is **really different** afterwards. A field not sent stays.
- Values are compared and kept as trimmed text; the sync sends some phones as numbers.
- `who` is the person logged in, `req.person.name`, whatever the form says. For the nightly sync: `Workshop sync`.
- `at` is `now()` from `clock.js`. Old lines are never changed.
- All else that the two routes do and answer stays.

**`GET /customers/71/history`**, for people logged in (else `401`; no such customer: `404`): a table, one `tbody` row for each line of this customer, the last written on top. One save writes its lines in the order name, phone, city.

Cells: `when(at)`, who, `Name`, `Phone` or `City`, before, after. An empty value shows as `(empty)`. No line yet: no table, and `Nobody has changed anything yet.`

`/as/leena` logs you in at the front office. `page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
