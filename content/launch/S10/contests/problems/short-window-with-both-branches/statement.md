Find the shortest stretch of time that has enough commits from both branches.

- You get the commit times (in seconds) of the `n` commits of `main` and the `m` commits of `feature`, **in no particular order**. Several may have the same time.
- A stretch from `L` to `R` includes every commit with `L ≤ time ≤ R`. Its length is `R - L`.

**Find the smallest length of a stretch with at least `x` commits of `main` and at least `y` of `feature`.** If none can, the answer is `-1`.

Write the function `shortestSpan(main, feature, x, y)` (in Python and C: `shortest_span`).
