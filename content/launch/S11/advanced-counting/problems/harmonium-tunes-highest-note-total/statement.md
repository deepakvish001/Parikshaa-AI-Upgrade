A tune starts at height `0`. Every next beat goes exactly one note **up** or one note **down**. A tune has exactly `a` up beats and `b` down beats, in any order. There is no floor: the height may become negative.

The **peak** of a tune is the largest height it ever has, the start included.

**Find the sum of the peaks of all different tunes, modulo `1000000007`.** Two tunes are different if at some beat one goes up and the other goes down.

Write the function `peakTotal(a, b)` (in Python and C: `peak_total`) that returns the sum.
