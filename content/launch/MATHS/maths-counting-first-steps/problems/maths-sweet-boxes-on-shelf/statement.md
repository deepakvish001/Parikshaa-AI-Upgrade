There are boxes of `m` flavours, `c[i]` boxes of flavour `i`; boxes of one flavour look exactly alike. **All** the boxes go in one row, and the **leftmost box must be of flavour 1**. **Find the number of different rows**, modulo `1000000007`.

- Two rows are different if some position holds a different flavour.
- If there is no box of flavour 1, no row is possible.

Write the function `countShelves(counts)` (in Python and C: `count_shelves`), where `counts[0]` belongs to flavour 1.
