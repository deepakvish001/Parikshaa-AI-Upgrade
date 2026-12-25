Meena teaches morse code at the old radio club. She has one long practice tape of dots `.` and dashes `-`. A dot takes `1` unit of airtime and a dash takes `3` units.

A **piece** is a non-empty run of neighbouring signals on the tape. Its airtime is the sum of the airtimes of its signals. Meena wants pieces whose airtime is at least `lo` and at most `hi`. Two pieces that are the same string of signals count once, even if they are cut from different places.

**Count the different pieces she can use.**

Write the function `countPieces(s, lo, hi)` (in Python and C: `count_pieces`) that returns this count.
