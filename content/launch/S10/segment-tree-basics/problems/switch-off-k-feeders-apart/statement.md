Under updates, find the largest load saved by switching off exactly `k` feeders in `l..r`, no two neighbouring.

`n` feeders stand in a row, and feeder `i` draws a load `a[i]`. **Two neighbouring feeders must never be off together.**

There are `q` events, in order:
- `1 i x 0`: the load of feeder `i` becomes `x`.
- `2 l r k`: only feeders `l` to `r` may be switched off, and **exactly `k`** of them must be. **Print the largest total load that can be saved**, or `-1` if `k` cannot be chosen without two neighbours.

A question switches nothing off for later events. Only feeders from `l` to `r` count, so feeder `l - 1` or `r + 1` never blocks a choice.

Write the function `bestRelief(load, events)` (in Python and C: `best_relief`) that returns the answers of the type 2 events in order.
