A fair ground has seats in a grid of `R` rows and `C` columns. Tickets are numbered `1` to `R × C`, and they are given out **ring by ring**, from the outside to the inside.

Ring 1 is the outer border of the grid. Ring 2 is the border of what is left after ring 1 is removed, and so on.

- Every ring starts at its **top-left** seat.
- Rings 1, 3, 5, ... are walked **clockwise**: first to the right.
- Rings 2, 4, 6, ... are walked **anticlockwise**: first downwards.
- If a ring is a single row, it is walked from left to right. If it is a single column, it is walked from top to bottom.

The next ring continues with the next ticket number.

**For each of `q` ticket numbers `k`, find the row and the column of its seat.** Rows and columns are counted from 1.

Write the function `findSeat(R, C, k)` (in Python and C: `find_seat`).
