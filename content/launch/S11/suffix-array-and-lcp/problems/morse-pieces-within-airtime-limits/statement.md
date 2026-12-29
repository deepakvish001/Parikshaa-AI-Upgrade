A tape `s` has dots `.` and dashes `-`; a dot takes `1` unit of airtime and a dash `3` units. A **piece** is a non-empty run of neighbouring signals, and its airtime is the sum over its signals.

**Count the different pieces whose airtime is at least `lo` and at most `hi`.** Two pieces that are the same string of signals count once, even if cut from different places.

Write the function `countPieces(s, lo, hi)` (in Python and C: `count_pieces`) that returns this count.
