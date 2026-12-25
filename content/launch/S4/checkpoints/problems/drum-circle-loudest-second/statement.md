In a drum circle, `n` drummers start together at second `0`. Drummer `i` has a period `p[i]` and hits the drum at seconds `p[i]`, `2·p[i]`, `3·p[i]` and so on. Several drummers may have the same period.

The **loudness** of a second is the number of drummers who hit in it. You record seconds `1` to `T`.

**Find the loudest recorded second and its loudness.** If several seconds are equally loud, take the earliest.

Write the function `loudestSecond(n, T, p)` (in Python and C: `loudest_second`) that returns the second and its loudness.
