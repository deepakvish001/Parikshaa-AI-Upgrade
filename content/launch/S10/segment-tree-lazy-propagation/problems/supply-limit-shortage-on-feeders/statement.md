The control room of the electricity board looks after `n` feeders in a row. Feeder `i` has a fixed demand of `demand[i]` units. The room can put a **supply limit** on feeders. A feeder with limit `v` is **short** by `demand[i] - v` units if its demand is more than `v`, and by `0` units otherwise.

At the start no feeder has a limit, so no feeder is short. Then `q` operations happen, in order:

- `1 l r v`: every feeder from `l` to `r` now has the limit `v`. The new limit replaces the old one. It may be higher or lower.
- `2 l r`: report the total shortage of the feeders from `l` to `r`.

**Answer every operation of type 2.** The demands never change.

Write the function `shortage(n, demand, ops)` that returns the answers in order. Each operation is a list `[type, l, r, v]`, with `v = 0` for type 2.
