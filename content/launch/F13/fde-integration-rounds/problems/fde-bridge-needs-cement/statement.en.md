**The round:** 60 minutes, one page from the customer, one small server.

> Sahyadri Infra builds bridges in the Konkan. A site engineer asks for cement in a chat group, three people write "ok", and nobody knows later who allowed what. Twice the same steel was ordered two times. We want requests, the right people in the right order, and then **one** order in our purchase office.

The login in front of us sends the name of the user in the header `X-User`. `people.json` gives the roles of each: a person may have more than one. Requests in memory are enough. **Write the routes in `server.js`.** All but `/waiting` answer with the request:

```json
{"id": "R-1", "item": "Cement, 40 bags", "rupees": 62000, "by": "ravi", "state": "waiting",
 "waitsFor": "accounts", "yes": ["meena"], "no": null, "order": null}
```

| Route | |
|---|---|
| `POST /requests` `{item, rupees}` | `201`. `item` is not empty or only spaces, `rupees` a whole number above 0, else `400` |
| `POST /requests/:id/answer` `{answer: "yes"}` or `{answer: "no", note}` | `200`. A no needs a `note`, else `400` |
| `PATCH /requests/:id` `{rupees}` | `200`. Only for the one who asked, else `403`; a wrong amount is `400` as above |
| `POST /requests/:id/send` | `200`. For anybody, if the order did not go at first |
| `GET /requests/:id` | `200` |
| `GET /waiting` | `200` and the ids that **this user** may answer now, oldest first |

**Who must say yes, in this order**

| Rupees | |
|---|---|
| up to 50,000 | `manager` |
| up to 5,00,000 | `manager`, `accounts` |
| more | `manager`, `accounts`, `director` |

- Only somebody with the role in `waitsFor` may answer. Nobody answers their **own** request, and nobody says yes **twice** to one request, even with two roles. Else `403`.
- A no ends it: `state` is `refused`, `no` is `{"who", "note"}`.
- A new amount makes every yes void: it starts again with the manager.
- With the last yes the `state` is `approved`. Then call `placeOrder(request)` from `office.js`. It gives the number: `state` is `ordered`, `order` is `"PO-1"`. It throws if the office is closed, and then no order was made: the request stays `approved` (still `200`) until somebody uses `/send`.
- The office makes a new order for **every** call. Two clicks at one moment may never make two.
- `waitsFor` is `null` unless the state is `waiting`. An answer or a new amount in another state, or `/send` when the state is not `approved`: `409`. Look at the state before you look at the person.
- An unknown request is `404`, a missing or unknown `X-User` is `401`. Errors have the form `{"error": "…"}`.

The server listens on `process.env.PORT`; you may use `express` and `zod`.
