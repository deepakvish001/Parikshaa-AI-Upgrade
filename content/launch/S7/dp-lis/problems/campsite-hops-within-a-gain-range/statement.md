Find the longest subsequence in which every step up is between `lo` and `hi`.

There are `n` campsites in walking order, at heights `h[1], ..., h[n]`. You choose some of them for night halts, **in walking order**. Each halt must be higher than the halt before it by **at least `lo`** and **at most `hi`** metres. The first halt can be any campsite.

**Return the largest number of halts.**

Write the function `mostHalts(n, lo, hi, h)` (in Python and C: `most_halts`) that returns this number.
