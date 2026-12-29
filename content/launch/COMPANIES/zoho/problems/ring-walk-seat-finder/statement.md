A grid of `R` rows and `C` columns is numbered `1` to `R × C` **ring by ring**, from the outside to the inside. **For each of `q` numbers `k`, find the row and the column of its seat.** Rows and columns are counted from 1.

- Ring 1 is the outer border. Ring 2 is the border of what is left after ring 1 is removed, and so on.
- Every ring starts at its **top-left** seat.
- Rings 1, 3, 5, ... are walked **clockwise**: first to the right.
- Rings 2, 4, 6, ... are walked **anticlockwise**: first downwards.
- A ring that is a single row is walked left to right; a single column, top to bottom.
- The next ring continues with the next number.

Write the function `findSeat(R, C, k)` (in Python and C: `find_seat`).
