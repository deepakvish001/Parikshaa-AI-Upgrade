A courier hub has a narrow sorting wall with `h` rows of `w` boxes. A parcel falls one row at a time. The box it is in decides what happens:

- `L`: it moves to the next row, one column to the left.
- `D`: it moves to the next row, same column.
- `R`: it moves to the next row, one column to the right.
- `X`: the box is jammed. The parcel stays in this box for good.

A move that would leave the wall (`L` in column 1, `R` in column `w`) goes straight down. Workers change the wall during the day, and testers send parcels through parts of it.

**Handle `q` events in order:**

- `1 i s`: row `i` gets new boxes, given by the string `s`.
- `2 l r c`: a parcel is put into column `c` of row `l`. It is taken out after it has passed row `r`. Report `i x` if it got stuck in row `i`, column `x`. Report `0 x` if it passed row `r` and is now in column `x`.

Write the function `trackParcels(h, w, wall, events)` (in Python and C: `track_parcels`) that returns the reports of the type 2 events.
