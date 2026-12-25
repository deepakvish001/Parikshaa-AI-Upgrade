At the post office, a long rack has `m + n` slots. The first `m` slots already hold parcels, sorted by parcel number from smallest to largest. The other `n` slots are empty. A new bundle of `n` parcels arrives, also sorted.

**Put all the parcels on the rack in sorted order, inside the rack array itself.** Equal numbers are all kept.

Write the function `mergeBundles(rack, m, bundle, n)` (in Python and C: `merge_bundles`). The array `rack` has size `m + n`, and the function changes it in place. It returns nothing. Try to use only a fixed amount of extra memory.
