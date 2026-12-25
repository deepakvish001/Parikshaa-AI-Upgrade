`n` vegetable stalls stand in a ring around the water tank of a mandi. Stall `i` is next to stall `i + 1`, and stall `n` is next to stall `1`.

Each stall writes one integer price for onions on its board. Stall `i` must choose a price from `l[i]` to `r[i]`, both included.

The **gap** between two neighbouring stalls is the difference of their prices. Buyers complain about gaps.

**Choose all the prices so that the sum of the `n` gaps around the ring is as small as possible. Print that sum.**

Write the function `leastGaps(l, r)` (in Python and C: `least_gaps`).
