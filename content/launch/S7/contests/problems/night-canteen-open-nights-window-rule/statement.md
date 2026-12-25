The night canteen is planning the next `n` nights. If it opens on night `i`, it earns `v[i]` rupees. On some nights this number is negative: opening that night loses money.

The warden has one rule. In **every block of `w` nights in a row**, the canteen must be open on **at least `lo`** of them and **at most `hi`** of them.

**Find the largest total money the canteen can end up with** over all `n` nights. It may be negative. Only blocks that lie fully inside the `n` nights count.

Write the function `bestProfit(v, w, lo, hi)` (in Python and C: `best_profit`) that returns this total.
