**Write `PUT /societies/:code` in `setup.js`**, which sets up a new housing society and may be sent any number of times.

Our sales desk presses "Set up", and a script sends this call. Last week it failed, and somebody pressed again and again. Lotus Park now has three admins, three senders at 2,000 rupees each, and double gates. The body:

```json
{"name": "Lotus Park", "plan": "large", "gates": ["Main", "Service"], "admin": {"name": "Farida Shaikh", "phone": "9800000417"}}
```

The set-up:

1. writes the society, its gates and its admin into the register (`register.js`);
2. makes a sender at the message company (`office.js`);
3. last of all, sends the welcome with the text of the starter. Then the state is `ready`.

| Case | Answer |
|---|---|
| This call has finished the set-up | `201` and the society |
| Finished before, with the same details | `200` and the society; nothing is made or sent |
| Code used with other details, finished or not | `409` and an `error`; nothing changes |
| A step fails | `502` and an `error` |
| Details missing or wrong | `400` (done in the starter) |

The society, as in `GET /societies/lotus`: `{"code", "name", "plan", "state": "ready", "sender": "S-1", "gates": ["Main", "Service"], "admins": ["9800000417"]}`.

- After a `502` the same call goes on where it stopped, also after a server restart.
- Any insert can fail. `makeSender` can fail **although the sender was made**: only the answer was lost.
- In the end there is one sender, one admin, each gate once and one welcome.
- Same calls at the same moment: one gets `201`, the others `200`.
- The order of the body's fields means nothing.

`trouble.js` lets the checks order a failure.
