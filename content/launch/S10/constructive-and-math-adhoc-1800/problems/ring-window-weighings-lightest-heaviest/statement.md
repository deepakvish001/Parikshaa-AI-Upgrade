`n` crates of onions stand in a ring, numbered `0` to `n - 1`; crate `0` follows crate `n - 1`. The weighbridge clerk weighed every group of `k` neighbouring crates: `b[i]` is the total of crates `i, i+1, ..., i+k-1` going round the ring. Single crates were never written down.

Every crate weighs a whole number of kilos, `0` or more.

**Find weights that give exactly these `n` totals and make the heaviest crate as light as possible.** Print that heaviest weight and then the weights. If no weights fit the totals, return only `-1`. Any correct list is accepted.

Write the function `rebuildRing(n, k, b)` (in Python and C: `rebuild_ring`) that returns the heaviest weight followed by the `n` weights.
