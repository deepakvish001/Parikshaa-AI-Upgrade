Count the rectangles of a letter grid in which every row is a palindrome.

The grid has `h` rows and `w` columns, with one small letter in each cell. A **window** is a rectangle of cells: some neighbouring rows and some neighbouring columns.

A window is **mirror-safe** when **every row inside it reads the same from left to right and from right to left**. The rows may differ from each other.

**Return the number of mirror-safe windows.** Two windows are different if their cells are at different places.

Write the function `mirrorWindows(board)` (in Python and C: `mirror_windows`), where `board` is the list of rows.
