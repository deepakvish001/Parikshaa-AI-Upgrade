**Worked example 4** reads its tests from the input, so you can try your own.

A hostel in Kota has solar panels on its roof, in n rows and m columns. A reading of 0 is a fault. The panels share a cable along each row and each column, so a fault switches off its whole row and column. The program marks them in place, with the flags in row 0 and column 0, and prints the counts of faults and of panels off.

| roof | grid | what it checks |
|---|---|---|
| 1 | 3 × 4, 2 faults inside | flags from inner cells |
| 2 | 3 × 3, a 0 in row 0 | `row0` is needed |
| 3 | 3 × 3, a 0 in column 0 | `col0` is needed |
| 4 | 2 × 2, no 0 | nothing changes |
| 5 | 1 × 5, one 0 | a single row |
| 6 | 4 × 1, one 0 | a single column |
| 7 | 3 × 3, a 0 at `(0, 0)` | the corner sets both booleans |

Roof 1 has faults at `(1, 1)` and `(2, 3)`. Rows 1 and 2 go off, and so do columns 1 and 3: 10 panels. A version that writes zeros during the scan gets 11, because its new zeros spread.

In roof 2, the 0 at `(0, 1)` switches off row 0 and column 1 only: the other rows print as `2 0 8` and `7 0 9`. In roof 7, the 0 at `(0, 0)` sets both `row0` and `col0`, and the inner `5 6` and `8 9` stay on.

> **Note:** Roofs 5 and 6 have no inner cells at all. The loops from 1 do nothing, and the 2 booleans do all the work.
