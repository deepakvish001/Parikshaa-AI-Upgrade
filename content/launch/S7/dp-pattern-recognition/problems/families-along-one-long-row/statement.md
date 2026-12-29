Seat guests in their given order on a row of chairs so that they move as little as possible from the chairs they want.

There are chairs numbered `1` to `n` and `m` guests in a fixed order, who must sit in that order from left to right. Guest `i` belongs to family `family[i]` and would like chair `want[i]`.

For two guests next to each other in the order:
- same family: the second sits **in the very next chair**;
- different family: **at least one empty chair** lies between them.

A guest on chair `c` has `|c − want[i]|` steps of discomfort. Several guests may want the same chair.

**Return the smallest total discomfort.** If the guests cannot be seated, return `-1`.

Write the function `seatGuests(n, family, want)` (in Python and C: `seat_guests`).
