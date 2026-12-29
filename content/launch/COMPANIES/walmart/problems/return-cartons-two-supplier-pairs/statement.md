There are `n` cartons; carton `i` holds `units[i]` bars and came from supplier `supplier[i]`. **Count the pairs of cartons that can be merged.**

Both rules must hold:

- their total number of bars is divisible by `k`;
- they came from **different** suppliers.

A pair is two different cartons, and their order does not matter. You only count the pairs: one carton may appear in many of them.

Write the function `mergeablePairs(n, k, units, supplier)` (in Python and C: `mergeable_pairs`) that returns the count.
