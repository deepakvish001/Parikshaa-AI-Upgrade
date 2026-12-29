**Choose exactly `k` pairs of farms so that all gains minus all tolls are as large as possible.** `n` farms form a tree with `n - 1` roads; the road between farm `i` and `parent[i]` has toll `toll[i]`.

A pair shares one machine. A farm is in at most one pair. Two farms can pair only if the way between them has one road or two roads.

A pair `a`, `b` earns `gain[a]` and `gain[b]`, and pays the toll of every road between them once. Pairs may use the same road, each paying its toll.

The result may be negative; `k` pairs can always be found.

Write `bestPairs(n, k, gain, parent, toll)` (in Python and C: `best_pairs`) that returns this value.
