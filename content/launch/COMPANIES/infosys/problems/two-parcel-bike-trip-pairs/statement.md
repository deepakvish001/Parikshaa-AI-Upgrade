A delivery rider has `n` parcels waiting and takes exactly **two** of them on a trip. The weight of parcel `i` is `w[i]` kilograms.

A pair of parcels is **safe to load** when both rules hold:

- their total weight is **at most** `cap`;
- their weights differ by **at least** `gap`, so that one can clearly go below and the other on top.

**Count the pairs of parcels that are safe to load.** A pair is two different parcels, and the order does not matter. Parcels with equal weight are still different parcels.

Write the function `loadPairs(w, cap, gap)` (in Python and C: `load_pairs`) that returns the number of pairs.
