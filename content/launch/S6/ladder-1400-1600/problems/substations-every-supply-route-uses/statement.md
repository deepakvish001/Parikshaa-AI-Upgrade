**Find all critical substations, listed in the order power passes through them.** If there is no route from `1` to `n` at all, return -1.

- There are `n` substations and `m` one-way lines. Power starts at substation `1`, and the hospital is at substation `n`.
- A line `u v` carries power from `u` to `v` only. Power can never come back to a substation it has left.
- A substation other than `1` and `n` is **critical** if every route from `1` to `n` passes through it.

Write `mustPass(n, lines)` (in Python and C: `must_pass`).
