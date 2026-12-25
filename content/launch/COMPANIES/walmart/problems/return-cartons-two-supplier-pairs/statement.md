A store sends unsold soap back to the warehouse. There are `n` return cartons. Carton `i` holds `units[i]` bars and came from supplier `supplier[i]`.

Two cartons can be merged into one shipment only if **both** rules hold:

- their total number of bars is divisible by `k`, so that it fills full crates of `k`;
- they came from **different** suppliers.

**Count the pairs of cartons that can be merged.** A pair is two different cartons, and their order does not matter. You only count the pairs: one carton may appear in many of them.

Write the function `mergeablePairs(n, k, units, supplier)` (in Python and C: `mergeable_pairs`) that returns the count.
