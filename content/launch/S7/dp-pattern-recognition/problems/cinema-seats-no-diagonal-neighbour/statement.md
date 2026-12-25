A film crew records the audience in a hall with `r` rows of `c` seats. Seat value `g[i][j]` says how good that seat looks on camera. A value of `-1` means the seat is broken.

The crew chooses some seats that are not broken, under two rules:
- **no three chosen seats are side by side** in one row;
- **no two chosen seats touch diagonally**: if a seat is chosen, the seats one row away and one column away are not.

Seats directly in front of each other are fine.

**Find the largest total value of chosen seats.**

Write the function `bestSeats(g)` (in Python and C: `best_seats`).
