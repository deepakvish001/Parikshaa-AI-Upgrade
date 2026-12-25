The gates of a canal stand on a circular path in the order `1, 2, ..., n`, and after gate `n` comes gate `1` again. A rule `u v` says: gate `u` must be opened before gate `v`.

The keeper only walks forward. He starts just before gate `1`, on round `1`. Again and again, he walks to the **next** gate on the path that is closed and allowed to open, and opens it. Walking past gate `n` back to the start begins a new round.

**Find the number of rounds he needs and the order in which he opens the gates.** If some gates can never be opened, print `-1`.

Write the function `keeperRounds(n, rules)` (in Python and C: `keeper_rounds`).
