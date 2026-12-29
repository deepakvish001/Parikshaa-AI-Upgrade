"Your car is ready, please bring ₹14,300." The SMS for Mrs. Kulkarni went to a stranger, for her phone number in the tool is a wrong one. Leena says it was not her, Omkar says it was not him, and the tool says nothing.

The pages of the customers are there. **In `server.js`, mend the two ways by which a customer changes, `POST /customers/:id` and `POST /sync`, and write `GET /customers/:id/history`.**

**Each change leaves a line** in `changes` of `db.js`:

```json
{"at": "2026-12-29T10:35:00.000Z", "who": "Leena Pawar", "customer": 71, "field": "phone", "from": "9822041177", "to": "9822041171"}
```

- One line for each of `name`, `phone` and `city` that is **really different** afterwards. Values are compared and kept as text without spaces at the ends; the sync sends some phones as numbers. A field that was not sent stays.
- `who` is the name of the person who is logged in, `req.person.name`, whatever the form may say. For the nightly sync it is `Workshop sync`.
- `at` is `now()` from `clock.js`. Old lines are never changed.
- Everything else that the two routes do and answer stays as it is.

**`GET /customers/71/history`**, for people who are logged in (else `401`; no such customer: `404`): a table with one row in its `tbody` for each line of this customer, the newest on top. If one save changes several fields, their lines are written in the order name, phone, city, and here too the last written stands on top.

The cells: `when(at)`, who, `Name`, `Phone` or `City`, before, after. An empty value shows as `(empty)`. No line yet: no table, and `Nobody has changed anything yet.`

`/as/leena` seats you at the front office. `page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
