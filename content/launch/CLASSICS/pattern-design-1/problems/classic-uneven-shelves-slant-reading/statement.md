A school library has `n` shelves, one below another. All shelves begin at the same left wall, but they hold different numbers of books. Every book has a number.

The book in shelf `i` at position `j` (both counted from 0, shelf 0 on top) lies on **slant** `i + j`.

The librarian reads slant 0 first, then slant 1, and so on. **Inside one slant she goes from the bottom shelf to the top shelf**, that is, from bottom-left to top-right. Places where a shelf has no book are skipped.

**List the book numbers in the order she reads them**, in time that grows in line with the number of books.

Write the function `diagonalOrder(n, rows)` (in Python and C: `diagonal_order`) that returns the numbers in that order.
