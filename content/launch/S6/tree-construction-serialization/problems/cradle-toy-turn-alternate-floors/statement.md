A toy hangs over a cradle. The top bead is on floor `1`. Under every bead there can be a **left** bead and a **right** bead, one floor lower.

The toy is stored as a record: write the bead's colour number, then the whole record of its left side, then the whole record of its right side. A side with no bead is written as `0`.

Grandmother now takes every bead on floor `1, 3, 5, ...` (the odd floors) and **swaps its two sides**, each side moving as one piece. Beads on even floors are not swapped.

**Print the record of the toy after this.**

Write the function `turnedRecord(record)` (in Python and C: `turned_record`).
