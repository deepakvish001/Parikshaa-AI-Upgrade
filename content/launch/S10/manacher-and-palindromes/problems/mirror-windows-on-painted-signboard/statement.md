A big signboard is painted as a grid with `h` rows and `w` columns. Each cell has one small letter.

A **window** is a rectangle of cells: some neighbouring rows and some neighbouring columns. The painter calls a window **mirror-safe** when **every row inside the window reads the same from left to right and from right to left**. The rows may differ from each other.

**Count the mirror-safe windows.** Two windows are different if their cells are at different places.

Write the function `mirrorWindows(board)` (in Python and C: `mirror_windows`) that returns the count. `board` is the list of rows.
