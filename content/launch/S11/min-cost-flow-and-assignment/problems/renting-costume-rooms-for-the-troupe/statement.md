A drama troupe has `n` actors. There are `m` costume rooms in the lane that can be rented.

Renting room `j` costs `f[j]` rupees once, and it has space for at most `cap[j]` actors. Actor `i` pays `d[i][j]` rupees of auto fare to use room `j`.

The troupe chooses which rooms to rent. Every actor must then get exactly one rented room.

**Find the smallest total of rent and fare.** If the rooms cannot hold all actors even when all are rented, the answer is `-1`.

Write the function `cheapestRooms(n, m, f, cap, d)` (in Python and C: `cheapest_rooms`) that returns this total.
