A round table top has centre `(0, 0)` and radius `R`. It gets `n` straight cuts. Cut `i` runs along the full line through `(x1, y1)` and `(x2, y2)`, right across the top. The pieces are not moved between cuts.

A line that misses the top, or only touches its rim, cuts nothing. Two cuts may lie on the same line; the second then changes nothing.

**Find the number of pieces after all the cuts.**

Write the function `countPieces(R, cuts)` (in Python and C: `count_pieces`) that returns this number.
