Choose the drilling hours among `n` hours so that the total profit is as large as possible.

- Drilling in hour `i` changes the profit by `a[i]` (maybe negative). Resting changes nothing.
- A **run** is a block of drilling hours in a row, with a resting hour (or the start or end of the plan) on both sides.
- Every run lasts at least `l` and at most `r` hours.
- After a **short** run, of at most `m` hours, rest at least `g` hours before the next run.
- After a **long** run, of more than `m` hours, rest at least `h` hours.

**Find the largest total profit.** Drilling nothing is allowed and gives `0`.

Write the function `bestDig(n, l, m, r, g, h, a)` (in Python and C: `best_dig`).
