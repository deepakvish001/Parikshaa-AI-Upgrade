A wedding hall has one row of chairs numbered `1` to `n`. `m` guests come in a fixed order, and they must sit in that order from left to right. Guest `i` belongs to family `family[i]` and would like chair `want[i]`.

Two guests next to each other in the order follow these rules:
- same family: the second sits **in the very next chair**;
- different family: **at least one empty chair** lies between them.

A guest on chair `c` walks `|c − want[i]|` steps of discomfort.

**Find the smallest total discomfort.** Several guests may want the same chair.

Write the function `seatGuests(n, family, want)` (in Python and C: `seat_guests`). If the guests cannot be seated, return `-1`.
