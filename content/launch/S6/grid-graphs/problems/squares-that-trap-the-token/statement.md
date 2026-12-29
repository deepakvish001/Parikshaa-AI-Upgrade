**Count the trap squares** of a board of `n` rows and `m` columns.

- `#` is a square with a peg and `.` is an empty square.
- A token on an empty square slides one square up, down, left or right, only onto empty squares.
- From an empty square **on the outer edge**, the token can be pushed off the board.
- A square is a **trap** if a token that starts there can never be pushed off.

Write `trappedSquares(board)` (in Python and C: `trapped_squares`) that returns the count.
