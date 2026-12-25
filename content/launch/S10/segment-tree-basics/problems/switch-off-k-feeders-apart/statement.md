An electricity board has `n` feeders in a row. Feeder `i` draws a load `a[i]`. In a power shortage, the board switches off some feeders. **Two neighbouring feeders must never be off together**, because the lane between them would be fully dark.

You get `q` events, in order:
- `1 i x 0`: the load of feeder `i` becomes `x`.
- `2 l r k`: today only feeders `l` to `r` may be switched off, and **exactly `k`** of them must be. **Print the largest total load that can be saved.** If `k` feeders cannot be chosen without two neighbours, print `-1`.

A question switches nothing off for later events. Only feeders from `l` to `r` count, so feeder `l - 1` or `r + 1` never blocks a choice.

Write the function `bestRelief(load, events)` (in Python and C: `best_relief`) that returns the answers of the type 2 events in order.
