A music contest has `n` bands and `m` kinds of instruments, numbered `0` to `m - 1`. The kit of a band is given as one integer `kit[i]`: bit `b` of it is `1` if the band plays instrument `b`.

Instrument `b` has a weight `w[b]`. The **difference** of two bands is the sum of the weights of the instruments that **exactly one** of the two plays.

**Find the sum of the differences over all pairs of bands.** A pair is two different bands, and each pair is counted once.

Write the function `totalDifference(n, m, w, kit)` (in Python and C: `total_difference`) that returns this sum.
