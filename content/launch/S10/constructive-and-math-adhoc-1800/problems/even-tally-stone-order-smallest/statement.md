A grain weigher has stones of `1, 2, ..., n` kilos, one of each. He puts all of them on one pan, one at a time. After each stone his boy writes the total on the pan in the tally book.

The weigher wants **exactly `q`** of the `n` written totals to be even.

**Find the order of stones that does this and is lexicographically smallest** (compare the first stone, then the second, and so on; the smaller weight wins at the first difference). If no order works, return only `-1`.

Write the function `stoneOrder(n, q)` (in Python and C: `stone_order`).
