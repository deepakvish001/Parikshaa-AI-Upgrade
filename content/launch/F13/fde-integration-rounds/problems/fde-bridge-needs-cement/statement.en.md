Build a small server where purchase requests get the right approvals in the right order, and then **one** order. **Write the routes in `server.js`.** You have 60 minutes.

A bridge builder's engineers ask for cement in a chat group. Nobody knows later who allowed what, and twice the same steel was ordered two times.

The header `X-User` names the user. `people.json` gives the roles of each: a person may have more than one. Requests in memory are enough. All routes but `/waiting` answer with the request:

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

**The rules**

1. Only somebody with the role in `waitsFor` may answer. Nobody answers their **own** request, and nobody says yes **twice** to one request, even with two roles. Else `403`.
2. A no ends it: `state` is `refused`, `no` is `{"who", "note"}`.
3. A new amount makes every yes void: it starts again with the manager.
4. With the last yes the `state` is `approved`. Then call `placeOrder(request)` from `office.js`. It gives the number: `state` is `ordered`, `order` is `"PO-1"`.
5. `placeOrder` throws if the office is closed, and then no order was made. The request stays `approved` (still `200`) until somebody uses `/send`.
6. The office makes a new order for **every** call. Two clicks at one moment may never make two.
7. `waitsFor` is `null` unless the state is `waiting`.
8. An answer or a new amount in another state, or `/send` when the state is not `approved`: `409`. Look at the state before you look at the person.
9. An unknown request is `404`, a missing or unknown `X-User` is `401`. Errors have the form `{"error": "…"}`.

The server listens on `process.env.PORT`; you may use `express` and `zod`.
