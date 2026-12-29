Write one safe log line for each webhook request, without private data. **Change the log in `server.js`.**

A payment is missing, and the payments collector's support asks for our webhook's log. Ours holds the residents' full phone numbers and UPI handles, and the key with which anybody can send us payments.

For each request to `/collector/events`, once it is answered, `console.log` writes:

```
webhook 200 event=pay-81 type=payment.paid flat=B-204 phone=4417
```

Here this message came to `/collector/events?key=kept-in-the-drawer`:

```json
{"id": "pay-81", "type": "payment.paid", "flat": "B-204", "amount": 1800,
 "payer": {"name": "Asha Rane", "phone": "+91 98220 14417", "upi": "asha.rane@upi"}}
```

- After `webhook` comes the status that the collector got.
- `phone` shows the last four **digits**. Spaces and dashes may stand anywhere, as in `98220-144 17`.
- Write `-` for a field that is missing, also when there is no `payer`.
- **Besides these lines and the opening line, nothing goes into the log**: no name, no handle, no key, no error text.

The answers stay as they are:

| | Status | Answer |
|---|---|---|
| kept | `200` | `{"received": true}` |
| wrong key; the body is not read | `401` | `{"error": "Wrong key"}` |
| not JSON | `400` | `{"error": "Not JSON"}` |
| `keep` throws, as for an unknown flat | `500` | `{"error": "Try again later"}` |

For `401` and `400` all four fields are `-`; for `500` they are known. Do not change `ledger.js`. The server listens on `process.env.PORT`.
