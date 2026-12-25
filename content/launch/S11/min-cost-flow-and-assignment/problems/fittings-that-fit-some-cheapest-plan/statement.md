A dance troupe has `n` dancers and `n` dresses. Altering dress `j` for dancer `i` takes `cost[i][j]` minutes.

A **plan** gives every dancer exactly one dress and every dress to exactly one dancer. A plan is **best** if its total minutes are as small as possible. There can be many best plans, and the costume manager has not chosen one yet.

**Count the pairs (dancer, dress) such that at least one best plan gives that dress to that dancer.**

Write the function `fittingPairs(n, cost)` (in Python and C: `fitting_pairs`) that returns this count.
