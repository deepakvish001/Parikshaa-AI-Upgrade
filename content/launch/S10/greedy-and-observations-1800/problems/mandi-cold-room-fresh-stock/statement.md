Farida sells spinach crates at the mandi for `n` days. On the morning of day `i`, `a[i]` fresh crates arrive. During that day, buyers ask for `b[i]` crates, and she may sell any crates she has.

A crate stays good for `L` days, counting the day it arrives: a crate that arrived on day `i` can be sold on days `i` to `i + L - 1` only. Each night she first throws away the crates that have just had their last day. Then, if more than `C` crates are left, she throws away crates until only `C` remain in her cold room. She chooses which crates to sell and which to throw.

**Find the largest total number of crates she can sell in the `n` days.**

Write the function `cratesSold(L, C, a, b)` (in Python and C: `crates_sold`).
