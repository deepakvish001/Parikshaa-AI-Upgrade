Find the smallest boat number such that boats `1` to that number can carry all `n` crates.

- `k` boats wait in a queue, numbered `1` to `k`. Boat `b` carries at most `cap[b]` kilograms.
- The boats leave strictly in queue order.
- A crate cannot be split.
- A boat may leave with any crates that fit together, or empty, and never comes back.

**Return that boat number. If even all `k` boats cannot carry the crates, the answer is `-1`.**

Write the function `lastBoat(weight, cap)` (in Python and C: `last_boat`).
