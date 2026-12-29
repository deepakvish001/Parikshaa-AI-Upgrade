There are `n` parcels, and parcel `i` weighs `w[i]` kilograms. A trip takes exactly **two**. **Count the pairs of parcels that are safe to load.**

A pair is **safe to load** when both rules hold:

- their total weight is **at most** `cap`;
- their weights differ by **at least** `gap`.

A pair is two different parcels, and order does not matter. Parcels with equal weight are still different parcels.

Write the function `loadPairs(w, cap, gap)` (in Python and C: `load_pairs`) that returns the number of pairs.
