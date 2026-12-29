There are `n` actors and `m` costume rooms that can be rented. **Choose which rooms to rent, give every actor exactly one rented room, and find the smallest total of rent and fare.** If the rooms cannot hold all actors even when all are rented, the answer is `-1`.

- Renting room `j` costs `f[j]` rupees once.
- It has space for at most `cap[j]` actors.
- Actor `i` pays `d[i][j]` rupees of auto fare to use room `j`.

Write the function `cheapestRooms(n, m, f, cap, d)` (in Python and C: `cheapest_rooms`) that returns this total.
