The rental runs two agents. One plans deliveries, one plans pickups, and both touch the same orders. On Friday the delivery agent took order `R-88` and asked its model. The model needed nine minutes. By then the pickup agent had taken the order over and moved the wardrobe to Monday. Then the delivery agent woke up and wrote its old plan over the new one.

**Write the class `Claims`.** An agent must claim an order before it writes to it. All times are whole minutes and never go back.

- `Claims(lasts)`: a claim runs for `lasts` minutes.
- `take(order, agent, now)`: asks for the order.
  - Nobody holds a running claim on it: `agent` gets a new claim. Return its **number**: `1` for the first claim ever given on this order, then `2`, `3` and so on.
  - `agent` itself holds the running claim: return the same number.
  - Another agent holds it: return `None`.
  - Whoever gets a number has the order until `now + lasts`. At exactly that minute the claim is over.
- `save(order, number, now)`: may the agent with this number write? Return `True` only if `number` is the **newest** number given on this order and was not given back. It may even be late: as long as nobody else took the order, no harm is done. After a `True` the claim runs until `now + lasts` again.
- `leave(order, number)`: gives the order back, and the claim is over at once. If `number` is not the newest, nothing happens.
