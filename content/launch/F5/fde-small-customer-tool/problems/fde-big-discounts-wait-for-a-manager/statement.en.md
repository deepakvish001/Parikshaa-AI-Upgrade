The front office may give 10% off. Above that the bill is held until a manager says yes; so far by phone, and nobody knows afterwards who said it. Last week two managers said yes to the same bill and the customer got it twice. Another one had approved the 15% she was told, and it went out with 40%.

`people.js` knows who is logged in (`req.person`, with `id`, `name`, `role`), `bills.js` keeps the bills, `billing.js` sends one. **Write three routes in `server.js`, for managers alone**: nobody logged in `401`, another role `403`.

**`GET /held`**: a table, in its `tbody` a row for each bill whose `state` is `held`, in the order of `allBills()`. The cells: bill, customer, `rupees(paise)`, discount as `15%`, the name of who asked, and the decision:

- a button `Approve B-31`, whose form also sends the `discount` that the page shows, and a field `Reason, B-31` (`reason`) with a button `Reject B-31`;
- for a bill that this manager asked for: only the words `You asked for this yourself.`

If none is held: no table, and `Nothing is waiting.`

**`POST /held/B-31/approve`** sends the bill to billing. Then `state` is `approved`, `decidedBy` the manager's id: `303` to `/held`. **`POST /held/B-31/reject`** sends nothing: `rejected`, `decidedBy` and the `reason` without spaces at the ends: `303` to `/held`.

| Refused, and nothing changes | |
|---|---|
| No such bill | `404` |
| The manager asked for it | `403` |
| Decided already, or **another manager is deciding at this moment** | `409`, the page names who |
| The discount is no longer the one that was seen (approve) | `409` |
| No reason (reject) | `400` |
| Billing is down | `502`; the bill is `held` as before and can be approved later |

`/as/farhan` and `/as/sushma` seat you as managers, `/as/leena` as front office. `page.js` gives `page(title, body)` and `esc(text)`. The server listens on `process.env.PORT`; you may use `express`.
