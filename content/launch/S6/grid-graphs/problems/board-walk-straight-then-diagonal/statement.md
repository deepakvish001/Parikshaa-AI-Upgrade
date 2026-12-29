**Find the fewest moves to land on `E`** on a board of `n` rows and `m` columns. If that is impossible, print `-1`.

- `S` is the start, `E` the goal, `#` a broken square and `.` a good square.
- On moves 1, 3, 5, ... the piece goes **straight**: one square up, down, left or right.
- On moves 2, 4, 6, ... it goes **slant**: one square diagonally.
- It must stay on the board and may not land on a broken square. Only the landing square matters, so a slant move may pass between two broken squares.
- You must move every turn. You may visit a square again.

Write `fewestMoves(board)` (in Python and C: `fewest_moves`) that returns the number.
