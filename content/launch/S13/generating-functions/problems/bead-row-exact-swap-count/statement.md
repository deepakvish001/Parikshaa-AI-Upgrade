**Count the bead rows that need exactly `k` adjacent swaps to be sorted, modulo `998244353`.** There are `m` shades, `1` (lightest) to `m` (darkest), and `c_i` beads of shade `i`. Beads of one shade look the same.

All beads stand in one row. Sorting makes shade numbers never go down from left to right. One **swap** exchanges two neighbouring beads, and the smallest possible number of swaps is used.

A row uses all the beads. Two rows are different if at some place their beads have different shades.

Write `countRows(k, counts)` (in Python and C: `count_rows`) that returns this number; `counts` holds `c_1, c_2, ..., c_m`.
