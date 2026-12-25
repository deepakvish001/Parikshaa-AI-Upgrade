A weigher in the vegetable mandi has stones of `1, 2, ..., n` kilos, one of each. He puts all of them on one pan, one at a time. After each stone his boy chalks one number on the wall: the largest `x` such that the stones `1, 2, ..., x` are **all** on the pan. If the 1 kilo stone is not there yet, he writes `0`.

The weigher wants the `n` chalked numbers to add up to exactly `total`.

**Find the order of stones that does this and is lexicographically largest** (compare the first stone, then the second, and so on; the heavier stone wins at the first difference). If no order works, return only `-1`.

Write the function `heaviestOrder(n, total)` (in Python and C: `heaviest_order`).
