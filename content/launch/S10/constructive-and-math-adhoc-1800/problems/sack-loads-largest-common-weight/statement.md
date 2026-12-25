A truck of potatoes weighs `w` kilos on the mandi weighbridge. The load must be packed into exactly `k` sacks. Each sack holds a whole number of kilos, at least `lo` and at most `hi`.

The buyer has one stone weight of `g` kilos and wants to check every sack with it alone, so `g` must divide the weight of every sack.

**Choose the sack weights so that the largest possible `g` works, and print that `g` with the `k` weights.** If the load cannot be packed at all, print only `-1`. Any correct list of weights is accepted.

Write the function `splitLoad(w, k, lo, hi)` (in Python and C: `split_load`).
