List the numbers of a jagged grid diagonal by diagonal. There are `n` shelves, one below another. All begin at the same left wall, but they hold different numbers of books. Every book has a number.

The book in shelf `i` at position `j` (both counted from 0, shelf 0 on top) lies on **slant** `i + j`.

Slant 0 is read first, then slant 1, and so on. **Inside one slant, go from the bottom shelf to the top shelf**, that is, from bottom-left to top-right. Places where a shelf has no book are skipped.

**List the book numbers in this reading order**, in time that grows in line with the number of books.

Write the function `diagonalOrder(n, rows)` (in Python and C: `diagonal_order`) that returns the numbers in that order.
