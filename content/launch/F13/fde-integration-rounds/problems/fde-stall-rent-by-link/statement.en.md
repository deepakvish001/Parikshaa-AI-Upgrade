Build a server that sends each stall a payment link for its rent, counts what is paid and sends reminder texts. **Write the routes in `server.js`.** You have 60 minutes.

A winter fair collects rent by phone, some of it in two or three parts. Last year people who had paid still got reminders. That must not happen again.

Given are `PAY_URL` from `pay.js` and `sendText(phone, text)` from `texts.js`, which throws if a text did not go. Keeping the rents in memory is enough.

| Route | Answer |
|---|---|
| `POST /rents` `{"stall": "B-12", "phone": "9822011111", "paise": 250000, "due": "2027-01-20"}` | Calls `POST PAY_URL/links` with `{ref: stall, paise}`, which answers `201` `{"link": "L-1", "url": "https://pay.example/L-1"}`. Then `201` `{"stall": "B-12", "url": "https://pay.example/L-1", "left": 250000}`. A stall that we have already: `200`, the same form, no new link. The payment firm fails: `502`, and nothing is kept |
| `GET /rents/:stall` | `200` and that form, or `404` |
| `POST /pay-events` | From the payment firm, see below |
| `POST /reminders/run` `{"today": "2027-01-17"}` | From the office's scheduler, each morning: `200` `{"sent": ["B-12"], "failed": [], "call": []}`, stalls in the order in which they were added |

**`POST /pay-events`** brings `{"id": "e-1", "link": "L-1", "paise": 100000}`.

1. `X-Pay-Signature` is the HMAC SHA-256, in small hex letters, of the body as it came, with `process.env.PAY_SECRET`. Wrong or missing: `401`.
2. Otherwise `200`, also for a link that we do not know.
3. The same `id` may come again and counts once. `left` never goes below 0.

**A run**

1. The three steps are 3 days before `due`, on `due`, 3 days after. A stall gets each step **at most once**, and nothing at all once `left` is 0.
2. The scheduler can miss a morning, or two. Then only the **latest** step that has come is sent, not the older ones as well.
3. The text is `Stall B-12: Rs 1500.00 left, due 2027-01-20. https://pay.example/L-1`, with what is left **now**.
4. A text that did not go puts the stall into `failed`; the next run tries it again. The other stalls get theirs.
5. From 7 days after `due` there is no text any more. The stall is in `call`, in every run, until it has paid.
6. The scheduler sometimes calls twice for one morning, even at the same moment. Nobody gets a text twice.

For trying out, `POST /desk/pay` with `{"link": "L-1", "paise": 100000}` plays a payment: the firm then sends us its signed event and says what we answered. Errors have the form `{"error": "…"}`, in your words. The server listens on `process.env.PORT`; you may use `express` and `zod`.
