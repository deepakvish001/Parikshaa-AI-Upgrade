Choose one integer price per stall so that the total difference between neighbours around a ring is smallest.

`n` stalls stand in a ring: stall `i` is next to stall `i + 1`, and stall `n` is next to stall `1`. Stall `i` must choose a price from `l[i]` to `r[i]`, both included.

The **gap** between two neighbouring stalls is the difference of their prices.

**Print the smallest possible sum of the `n` gaps around the ring.**

Write the function `leastGaps(l, r)` (in Python and C: `least_gaps`).
