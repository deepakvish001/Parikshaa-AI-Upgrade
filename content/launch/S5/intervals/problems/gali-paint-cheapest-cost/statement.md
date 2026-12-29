A lane runs from metre 0 up to metre `L`, and painters have made offers for parts of it. Find the smallest total cost to paint every metre of `[0, L)`.

Painter `i` offers to paint any metre between `l` and `r` for `c` rupees per metre. The offer covers `[l, r)`: metre `l` is in, metre `r` is not. So an offer `0 6 5` covers the metres 0, 1, 2, 3, 4 and 5, at 5 rupees each.

Any number of painters can work at the same time. Each metre can go to any painter whose offer covers it, so it goes to the cheapest one.

**For each lane, print the smallest total cost.** If some metre is not covered by any offer, print `-1`.

Write the function `cheapestPaint(L, offers)` (in Python and C: `cheapest_paint`) that returns this cost for one lane. The total can be as large as `10^6 · 10^4 = 10^10`, which does not fit in a 32-bit `int`: use 64-bit numbers. A lane can have `3 · 10^4` offers, so checking every offer for every piece of the lane is too slow.
