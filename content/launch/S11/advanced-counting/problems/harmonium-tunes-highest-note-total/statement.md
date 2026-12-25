Meera practises on her harmonium. A tune starts on the middle note, which we call height `0`. Every next beat goes exactly one note **up** or one note **down**. Her tune has exactly `a` up beats and `b` down beats, in any order. There is no floor: the height may become negative.

The **peak** of a tune is the largest height it ever has, the start included.

**Meera plays every different tune once. Find the sum of their peaks, modulo `1000000007`.** Two tunes are different if at some beat one goes up and the other goes down.

Write the function `peakTotal(a, b)` (in Python and C: `peak_total`) that returns the sum.
