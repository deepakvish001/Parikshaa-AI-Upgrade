**Find the fewest moves to take a token from square `S` to square `T`** on a board of `r` rows and `c` columns. If it cannot be done, the answer is `-1`.

The token always has one of three **styles**:

- `W`: one square up, down, left or right. You start with this style.
- `D`: one square diagonally.
- `H`: like a chess horse, 2 squares one way and 1 square to the side. It jumps over anything in between.

A square marked `W`, `D` or `H` changes your style: **as soon as you land on it, you must take that style** and keep it until you land on another marked square. On `.`, `S` and `T` the style does not change. You can never land on a wall `#` or leave the board. You may reach `T` in any style.

Write `fewestMoves(board)` (in Python and C: `fewest_moves`) that returns this number.
