Choose seats of the largest total value without three in a row side by side or any two touching diagonally.

A hall has `r` rows of `c` seats. Seat value `g[i][j]` says how good the seat is, and `-1` means it is broken.

Choose seats that are not broken, under two rules:
- **no three chosen seats are side by side** in one row;
- **no two chosen seats touch diagonally**: if a seat is chosen, the seats one row away and one column away are not.

Seats directly in front of each other are fine.

**Return the largest total value of chosen seats.**

Write the function `bestSeats(g)` (in Python and C: `best_seats`).
