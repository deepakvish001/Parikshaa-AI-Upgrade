The locksmith guild has a round lock with `n` pin holes in a circle, numbered `0` to `n - 1`. Hole `i` can take a tooth of height at most `b_i`. There is also a round key with `n` teeth in a circle. Tooth `j` has height `a_j`.

The key can be put in after turning it by `r` steps, `0 ≤ r < n`. Then tooth `(i + r) mod n` sits over hole `i`. A tooth that is taller than its hole must be filed down to fit, and filing off one unit of height costs one unit of work. A tooth shorter than its hole needs nothing.

**Find the least total work over all turns `r`, the smallest turn that needs that work, and the number of turns that need it.** Each turn is judged on its own, starting from the unfiled key.

Write the function `bestTurn(n, a, b)` (in Python and C: `best_turn`) that returns these three numbers.
