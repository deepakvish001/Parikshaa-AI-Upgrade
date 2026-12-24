At Malpe harbour, `n` crates of fish must be sent out. `k` boats wait in a queue, numbered `1` to `k`, and boat `b` can carry at most `cap[b]` kilograms. The boats leave strictly in queue order. A crate cannot be split. A boat may leave with any crates that fit together, or even empty, and it never comes back.

**Find the smallest boat number such that boats `1` to that number can carry all the crates.** If even all `k` boats cannot, the answer is `-1`.

Write the function `lastBoat(weight, cap)` (in Python and C: `last_boat`).
