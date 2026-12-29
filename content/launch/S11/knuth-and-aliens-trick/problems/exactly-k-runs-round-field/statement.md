`n` plots form a ring: plot `i` is next to plot `i+1`, and plot `n` is next to plot `1`. Harvesting plot `i` changes the profit by `a[i]` (it can be negative).

A **run** is a group of neighbouring plots along the ring; it may pass from plot `n` to plot `1`. Two runs must have at least one unharvested plot between them. At least one plot of the ring is always left unharvested.

There must be **exactly `k` runs**. **Find the largest total profit.**

Write the function `bestRuns(n, k, a)` (in Python and C: `best_runs`) that returns it.
