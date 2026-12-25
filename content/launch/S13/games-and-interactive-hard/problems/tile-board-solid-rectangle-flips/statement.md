A toy maker sells a board with `h` rows and `w` columns of tiles. Each tile is black on one side and white on the other. Row `1` is at the top and column `1` is on the left.

Two players take turns. In a turn the player chooses a rectangle of tiles, of any height and width from `1` up. Two things must hold:

- The rectangle is solid: it contains every tile between its first and last row and between its first and last column.
- The tile in its **bottom right corner shows black**.

Then the player turns over **all** tiles of the rectangle: black ones become white and white ones become black. The player who cannot move, because every tile is white, loses. (The game always ends.)

**Count the first moves after which the first player surely wins**, if both players play as well as possible from then on. Two moves are different if their rectangles are different. If the first player cannot win, the answer is `0`.

Write the function `winningMoves(h, w, board)` (in Python and C: `winning_moves`), where `board` holds the rows as strings. It returns the count.
