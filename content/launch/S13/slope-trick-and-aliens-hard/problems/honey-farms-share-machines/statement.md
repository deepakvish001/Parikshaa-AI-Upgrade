There are `n` honey farms in the hills of Coorg, and `n - 1` roads join them into one tree. The road between farm `i` and farm `parent[i]` has a toll of `toll[i]` rupees.

The state gives out exactly `k` honey machines. A machine is shared by two different farms, and a farm can have a part in at most one machine. Two farms can share only if they are close: the way between them has one road or two roads. If farms `a` and `b` share a machine, farm `a` earns `gain[a]`, farm `b` earns `gain[b]`, and the toll of every road between them is paid once for this pair. Different pairs may use the same road; then each of them pays its toll.

**Choose exactly `k` pairs so that all gains minus all tolls are as large as possible.** The result may be negative. In the given limits `k` pairs can always be found.

Write the function `bestPairs(n, k, gain, parent, toll)` (in Python and C: `best_pairs`) that returns this value.
