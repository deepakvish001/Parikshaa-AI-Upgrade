A wall has `h` rows of `w` boxes. A parcel falls one row at a time, and its box decides the move:

- `L`: next row, one column to the left.
- `D`: next row, same column.
- `R`: next row, one column to the right.
- `X`: jammed. The parcel stays in this box for good.

A move that would leave the wall (`L` in column 1, `R` in column `w`) goes straight down.

**Handle `q` events in order:**

- `1 i s`: row `i` gets new boxes, given by the string `s`.
- `2 l r c`: a parcel is put into column `c` of row `l` and taken out after it has passed row `r`. Report `i x` if it got stuck in row `i`, column `x`. Report `0 x` if it passed row `r` and is now in column `x`.

Write the function `trackParcels(h, w, wall, events)` (in Python and C: `track_parcels`) that returns the reports of the type 2 events.
