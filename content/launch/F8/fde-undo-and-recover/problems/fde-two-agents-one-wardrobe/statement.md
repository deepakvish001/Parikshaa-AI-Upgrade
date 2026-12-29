Build claims on orders, so that a slow agent cannot write its old plan over a newer one.

A rental's delivery agent took order `R-88` and thought for nine minutes. Meanwhile the pickup agent took it over and moved the wardrobe to Monday. Then the first one wrote its old plan over the new one.

**Write the class `Claims`.** All times are whole minutes and never go back.

- `Claims(lasts)`: a claim runs for `lasts` minutes.
- `take(order, agent, now)`: asks for the order.
  - Nobody holds a running claim on it: `agent` gets a new claim. **Return its number**: `1` for the first claim ever given on this order, then `2`, `3` and so on.
  - `agent` itself holds the running claim: **return** the same number.
  - Another agent holds it: **return** `None`.
  - Whoever gets a number has the order until `now + lasts`. At exactly that minute the claim is over.
- `save(order, number, now)`: **return** `True` only if `number` is the **newest** number given on this order and was not given back. It may even be late, as long as nobody else took the order. After a `True` the claim runs until `now + lasts` again.
- `leave(order, number)`: gives the order back, and the claim is over at once. If `number` is not the newest, nothing happens.
