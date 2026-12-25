A courier hub sorts parcels with a tall wall that has `r` rows of `c` boxes. Every box has a **flap** with a fixed list of directions, such as `LDR` or `RR`. `L` means down-left, `D` means straight down and `R` means down-right.

A flap uses its list in turn. The first parcel that reaches the box goes the first way, the second parcel goes the second way, and so on. After the end of the list it starts again from the beginning.

A parcel enters a box in row 1 from the top and drops one row with every box. If a direction would take it outside the wall (`L` in column 1 or `R` in column `c`), it goes straight down, and the flap still counts that turn. After row `r` it falls into the bin under its column.

`top[j]` parcels are poured into column `j` of row 1. **Find how many parcels end in each bin.**

Write the function `parcelsAtBottom(r, c, top, flap)` (in Python and C: `parcels_at_bottom`). `flap` holds the `r * c` lists row by row.
