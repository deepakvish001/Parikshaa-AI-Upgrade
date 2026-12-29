**Count the winning first moves in a game of flipping tile rectangles.** The board has `h` rows and `w` columns of tiles, black on one side and white on the other. Row `1` is at the top, column `1` on the left.

Two players take turns. A turn chooses a rectangle of tiles, of any height and width from `1` up:

- It is solid: every tile between its first and last row and first and last column is in it.
- Its **bottom right tile shows black**.

Then **all** its tiles are turned over: black becomes white and white becomes black. A player who cannot move, because every tile is white, loses. (The game always ends.)

**Count the first moves after which the first player surely wins** with best play by both. Moves are different if their rectangles are different. If the first player cannot win, the answer is `0`.

Write `winningMoves(h, w, board)` (in Python and C: `winning_moves`), where `board` holds the rows as strings. It returns the count.
