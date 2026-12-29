Lake View society misses a payment. The collector's support writes: "Please send us yesterday's log of your webhook." The log is ready, but it holds the full phone numbers and UPI handles of the residents, and the key with which anybody can send us payments. Nobody may send that by mail.

**Change the log in `server.js`** so that it can be sent as it is. For each request to `/collector/events`, once it is answered, `console.log` writes one line:

```
webhook 200 event=pay-81 type=payment.paid flat=B-204 phone=4417
```

for this message, sent to `/collector/events?key=kept-in-the-drawer`:

```json
{"id": "pay-81", "type": "payment.paid", "flat": "B-204", "amount": 1800,
 "payer": {"name": "Asha Rane", "phone": "+91 98220 14417", "upi": "asha.rane@upi"}}
```

- After `webhook` comes the status that the collector got.
- `phone` shows the last four **digits**. Residents write spaces and dashes anywhere, as in `98220-144 17`.
- A field that the message does not have is written `-`, also when `payer` is missing.
- **Besides these lines and the opening line, nothing goes into the log**: no name, no handle, no key, no error text.

The answers stay as they are:

| | Status | Answer |
|---|---|---|
| kept | `200` | `{"received": true}` |
| wrong key; the body is not read | `401` | `{"error": "Wrong key"}` |
| not JSON | `400` | `{"error": "Not JSON"}` |
| `keep` throws, as for a flat it does not know | `500` | `{"error": "Try again later"}` |

For `401` and `400` all four fields are `-`; for `500` they are known. `ledger.js` cannot be changed. The server listens on `process.env.PORT`.
