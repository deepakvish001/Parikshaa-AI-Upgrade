**Play a snake game on a board of `R` rows and `C` columns. After every move print the score, the number of sweets eaten. When the snake crashes, print `-1` and stop.**

The snake starts with length 1 at row 0, column 0. Sweets are placed one at a time: only the next sweet of the list is on the board. Each move is `U`, `D`, `L` or `R` and takes the head one cell. If the new head is on the current sweet, the snake eats it and grows by 1: its tail stays. Otherwise the tail cell is freed first, then the head moves in. The snake crashes if the head leaves the board or lands on a cell of its body.

Write the function `playSnake` (in Python and C: `play_snake`) that handles the moves.
