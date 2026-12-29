**Find the sum of the differences over all pairs of bands.** Write the function `totalDifference(n, m, w, kit)` (in Python and C: `total_difference`) that returns this sum.

There are `n` bands and `m` instruments numbered `0` to `m - 1`. A band's kit is one integer `kit[i]`: bit `b` of it is `1` if the band plays instrument `b`. Instrument `b` has weight `w[b]`. The **difference** of two bands is the sum of the weights of the instruments that **exactly one** of the two plays. A pair is two different bands, counted once.
