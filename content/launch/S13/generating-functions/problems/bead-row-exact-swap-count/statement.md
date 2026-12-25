A lab has beads in `m` shades, numbered from `1` (lightest) to `m` (darkest). There are `c_i` beads of shade `i`. Beads of the same shade look the same.

All beads are laid out in one row. Then a robot arm sorts the row, so that the shade numbers never go down from left to right. In one **swap** the arm exchanges two beads that are next to each other. The arm is clever: it always uses the smallest possible number of swaps.

**Count the different starting rows that need exactly `k` swaps, modulo `998244353`.** A row uses all the beads. Two rows are different if at some place they have beads of different shades.

Write the function `countRows(k, counts)` (in Python and C: `count_rows`) that returns this number; `counts` holds `c_1, c_2, ..., c_m`.
