There are `n` dancers and `n` dresses, and altering dress `j` for dancer `i` takes `cost[i][j]` minutes. **Count the pairs (dancer, dress) such that at least one best plan gives that dress to that dancer.**

- A **plan** gives every dancer exactly one dress and every dress to exactly one dancer.
- A plan is **best** if its total minutes are as small as possible. There can be many best plans.

Write the function `fittingPairs(n, cost)` (in Python and C: `fitting_pairs`) that returns this count.
