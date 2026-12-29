**For every `k = 1, 2, ..., m`, find the largest total income (leaves minus tolls) when exactly `k` pickers walk.**

A tea garden is a tree of `n` places. Place `1` is the gate, and every other place `v` has one lane coming from place `p_v`. A **dead end** is a place with no lane going on. Every picker starts at the gate and walks down to a dead end, choosing the way freely. Many pickers can take the same lane. On the lane to `v`:

- The first picker picks leaves worth `c_1` rupees, the second `c_2`, and so on up to `c_t`. Later pickers find nothing. The values never go up: `c_1 ≥ c_2 ≥ ... ≥ c_t`.
- **Every** picker who walks it pays a toll of `z_v` rupees.

The answers are independent. One can be negative, because all `k` pickers must walk.

Write `bestHarvest(n, m, parent, toll, shares)` (in Python and C: `best_harvest`) that returns the `m` numbers.
