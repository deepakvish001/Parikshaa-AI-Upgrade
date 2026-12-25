The floor of the village post office is a huge grid of tiles. `n` parcels lie on it, parcel `i` on row `r_i`, column `c_i`. No two parcels are on the same tile.

The postman may pick up a parcel only if, at that moment, **at least one other parcel still on the floor is in the same row or the same column**. He picks up one parcel at a time.

**Find the largest number of parcels he can pick up** if he chooses the order well.

Write the function `mostRemovable(r, c)` (in Python and C: `most_removable`) that returns this number.
