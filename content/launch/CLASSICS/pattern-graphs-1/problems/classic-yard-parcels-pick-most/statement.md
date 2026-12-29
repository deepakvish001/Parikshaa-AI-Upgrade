Remove as many parcels as possible from a huge grid of tiles. `n` parcels lie on it, parcel `i` on row `r_i`, column `c_i`. No two parcels are on the same tile.

A parcel may be picked up only if, at that moment, **at least one other parcel still on the floor is in the same row or the same column**. Parcels are picked up one at a time.

**Find the largest number of parcels that can be picked up** with the best order.

Write the function `mostRemovable(r, c)` (in Python and C: `most_removable`) that returns this number.
