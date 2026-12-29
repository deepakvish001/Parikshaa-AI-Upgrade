A machine works on a grid of `r` rows and `c` columns; a cell is free `.` or blocked `#`. It starts on the top-left cell (always free), facing **right**. It cleans every cell it stands on and never enters a cleaned cell again. **Find how many cells are cleaned, and the row and column where it stops.**

At each step:

1. If the cell straight ahead is inside the floor, free and not cleaned, it moves there.
2. Otherwise it turns 90 degrees towards its **preferred side** and moves one cell, if that cell can be entered.
3. If not, it turns to the other side and moves one cell, if that cell can be entered.
4. If neither side works, it stops.

The preferred side is **right** at the start. After every turn it becomes the **opposite of the side just turned to**. Straight moves do not change it. The machine never turns back.

Write the function `scrub(floor)` that returns these three numbers. Rows and columns are numbered from 1.
