A repository has two branches, `main` and `feature`. You have the commit time (in seconds) of each of the `n` commits of `main` and each of the `m` commits of `feature`. The log gives them **in no particular order**, and several commits may have the same time.

A stretch of time from `L` to `R` includes every commit with `L ≤ time ≤ R`. Its length is `R - L`.

**Find the smallest length of a stretch that includes at least `x` commits of `main` and at least `y` commits of `feature`.** If no stretch can do this, the answer is `-1`.

Write the function `shortestSpan(main, feature, x, y)` (in Python and C: `shortest_span`).
