Before Diwali, the families of a gali in Jaipur want their lane painted, from metre 0 up to metre `L`. Several painters came to the society with offers. Painter `i` says: "I can paint any metre between `l` and `r` for `c` rupees per metre". The offer covers the metres in `[l, r)`: metre `l` is in, metre `r` is not. So an offer `0 6 5` covers the 6 metres 0, 1, 2, 3, 4 and 5, at 5 rupees each.

Any number of painters can work at the same time, and each metre can go to any painter whose offer covers it. Mrs. Rathore, the society secretary, will give every metre to the cheapest painter who can paint it.

**For each lane, print the smallest total cost to paint every metre of `[0, L)`.** If some metre is not covered by any offer, the lane cannot be finished: print `-1`.

Write the function `cheapestPaint(L, offers)` (in Python and C: `cheapest_paint`) that returns this cost for one lane. The total can be as large as `10^6 · 10^4 = 10^10`, which does not fit in a 32-bit `int`: use 64-bit numbers. A lane can have `3 · 10^4` offers, so checking every offer for every piece of the lane is too slow.
