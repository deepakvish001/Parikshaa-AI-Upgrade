Find the largest total number of crates that can be sold in `n` days.

On the morning of day `i`, `a[i]` fresh crates arrive. During that day, buyers ask for `b[i]` crates, and any crates in stock may be sold.

A crate stays good for `L` days, counting the day it arrives: a crate that arrived on day `i` can be sold on days `i` to `i + L - 1` only.

Each night, first the crates that have just had their last day are thrown away. Then, if more than `C` crates are left, crates are thrown away until only `C` remain in the cold room. You choose which crates to sell and which to throw.

**Return that largest total.**

Write the function `cratesSold(L, C, a, b)` (in Python and C: `crates_sold`).
