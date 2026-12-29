Find the least work needed to file a round key so it fits a round lock, over all turns.

- The lock has `n` holes in a circle, numbered `0` to `n - 1`. Hole `i` takes a tooth of height at most `b_i`.
- The key has `n` teeth in a circle. Tooth `j` has height `a_j`.
- Turned by `r` steps (`0 ≤ r < n`), tooth `(i + r) mod n` sits over hole `i`.
- A tooth taller than its hole must be filed down, one unit of height costing one unit of work. A shorter tooth needs nothing.
- Each turn starts from the unfiled key.

Write the function `bestTurn(n, a, b)` (in Python and C: `best_turn`). **Return the least total work over all `r`, the smallest turn needing it, and the number of turns needing it.**
