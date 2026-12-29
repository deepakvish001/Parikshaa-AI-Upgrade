Swap the two sides of every bead on the odd floors of a binary tree, and print the new record.

- The top bead is on floor `1`. Under every bead there can be a **left** and a **right** bead, one floor lower.
- The record is: the bead's colour number, then the whole record of its left side, then that of its right side. A side with no bead is written as `0`.
- On floors `1, 3, 5, ...` every bead **swaps its two sides**, each side moving as one piece.
- Beads on even floors are not swapped.

**Return the record of the toy after this.**

Write the function `turnedRecord(record)` (in Python and C: `turned_record`).
