Find the smallest number of leading operations that can bring every row down to zero. A field has `n` rows of cut wheat, and row `i` has `h[i]` bundles. There is a fixed list of `q` tractor trips, which happen **in the given order**.

Trip `j` passes rows `l` to `r`. From each of these rows it may pick up any number of bundles from `0` to `v`. The choice can be different for every row.

**Find the smallest `k` such that the first `k` trips can leave every row with no bundles.** If even all `q` trips are not enough, the answer is `-1`.

Write the function `fewestTrips(h, trips)` (in Python and C: `fewest_trips`) that returns `k`.
