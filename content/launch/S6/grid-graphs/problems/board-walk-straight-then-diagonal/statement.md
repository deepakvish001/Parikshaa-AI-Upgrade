A new board game uses a board of `n` rows and `m` columns. `S` is the start, `E` is the goal, `#` is a broken square and `.` is a good square.

Your piece changes its way of moving every turn:

- On moves 1, 3, 5, ... it goes **straight**: one square up, down, left or right.
- On moves 2, 4, 6, ... it goes **slant**: one square diagonally.

The piece must stay on the board and may not land on a broken square. Only the square it lands on matters, so a slant move may pass between two broken squares. You must move every turn. You may visit a square again.

**Find the fewest moves to land on `E`.** If that is impossible, print `-1`.

Write the function `fewestMoves(board)` (in Python and C: `fewest_moves`) that returns the number.
