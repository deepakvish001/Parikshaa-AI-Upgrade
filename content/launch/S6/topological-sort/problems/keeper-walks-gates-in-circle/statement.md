A keeper walks forward round a circle of gates. Find how many rounds he needs and the order in which he opens them.

- The gates stand in the order `1, 2, ..., n`, and after gate `n` comes gate `1` again.
- A rule `u v` says: gate `u` must be opened before gate `v`.
- He starts just before gate `1`, on round `1`.
- Again and again, he walks to the **next** gate on the path that is closed and allowed to open, and opens it.
- Walking past gate `n` back to the start begins a new round.

**Return the number of rounds and the opening order. If some gates can never be opened, print `-1`.**

Write the function `keeperRounds(n, rules)` (in Python and C: `keeper_rounds`).
