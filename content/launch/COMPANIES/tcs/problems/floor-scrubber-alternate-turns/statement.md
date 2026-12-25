A cleaning machine works on the floor of a godown. The floor is a grid of `r` rows and `c` columns. A cell is free `.` or holds a stack of boxes `#`. The machine starts on the top-left cell, which is always free, and faces **right**. It cleans every cell it stands on, and it never enters a cleaned cell again.

At each step it does this:

1. If the cell straight ahead is inside the floor, free and not cleaned, it moves there.
2. Otherwise it turns by 90 degrees towards its **preferred side** and moves one cell, if that cell can be entered.
3. If not, it turns to the other side and moves one cell, if that cell can be entered.
4. If neither side works, it stops.

The preferred side is **right** at the start. After every turn, the preferred side becomes the **opposite of the side it just turned to**. Straight moves do not change it. The machine never turns back.

**Find how many cells are cleaned, and the row and column where the machine stops.**

Write the function `scrub(floor)` that returns these three numbers. Rows and columns are numbered from 1.
