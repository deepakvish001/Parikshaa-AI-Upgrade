Decide on which of `n` nights the canteen opens, for the largest total money.

- Opening on night `i` earns `v[i]` rupees, which can be negative.
- In **every block of `w` nights in a row**, the canteen must be open **at least `lo`** and **at most `hi`** of them.
- Only blocks lying fully inside the `n` nights count.

**Return the largest total money. It may be negative.**

Write the function `bestProfit(v, w, lo, hi)` (in Python and C: `best_profit`) that returns this total.
