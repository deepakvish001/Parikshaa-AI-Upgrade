Around the village borewell lie `n` plots in a ring. Plot `i` is next to plot `i+1`, and plot `n` is next to plot `1`. Harvesting plot `i` changes the day's profit by `a[i]` (it can be negative).

A harvester makes **runs**. A run is a group of neighbouring plots along the ring, and it may pass from plot `n` to plot `1`. Two different runs must have at least one unharvested plot between them. At least one plot of the ring is always left unharvested.

The contract says the harvester must make **exactly `k` runs**. **Find the largest total profit.**

Write the function `bestRuns(n, k, a)` (in Python and C: `best_runs`) that returns it.
