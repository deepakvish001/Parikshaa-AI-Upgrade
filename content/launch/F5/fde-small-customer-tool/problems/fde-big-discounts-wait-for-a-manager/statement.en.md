**Write three routes in `server.js`** where a manager approves or rejects bills that are held for a big discount.

Until now managers said yes by phone. Two of them approved the same bill, and the customer got it twice. Another approved 15%, and the bill went out with 40%.

`people.js` gives `req.person` (`id`, `name`, `role`), `bills.js` keeps the bills, `billing.js` sends one. Nobody logged in: `401`. Not a manager: `403`.

**`GET /held`**: a table, one `tbody` row for each bill whose `state` is `held`, in the order of `allBills()`. Cells: bill, customer, `rupees(paise)`, discount as `15%`, the name of who asked, and the decision:

- a button `Approve B-31`, whose form also sends the `discount` shown, and a field `Reason, B-31` (`reason`) with a button `Reject B-31`;
- for a bill this manager asked for: only `You asked for this yourself.`

If none is held: no table, and `Nothing is waiting.`

**`POST /held/B-31/approve`** sends the bill to billing. Then `state` is `approved` and `decidedBy` the manager's id.

**`POST /held/B-31/reject`** sends nothing. It sets `state` to `rejected`, `decidedBy`, and the `reason`, trimmed. Both answer `303` to `/held`.

| Refused, and nothing changes | |
|---|---|
| No such bill | `404` |
| The manager asked for it | `403` |
| Decided already, or **another manager is deciding at this moment** | `409`, the page names who |
| Approve: the discount is no longer the one seen | `409` |
| Reject: no reason | `400` |
| Billing is down | `502`; the bill stays `held` and can be approved later |

`/as/farhan` and `/as/sushma` log you in as managers, `/as/leena` as front office. `page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
