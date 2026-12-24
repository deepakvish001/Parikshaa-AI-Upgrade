A library gets a big donation. Carton `1` is the outer carton. Each carton holds a row of things, and each thing is a book (a positive code) or another carton (written `-j` for carton `j`). Books are catalogued in reading order: go through a carton's row from the front, and when you meet a carton, finish everything inside it before the next thing in the row. A carton may be empty.

The librarian may also find that the carton she is working in is damaged by water. Then she throws away everything still left in it.

**Write the class `CartonReader`,** built from the rows of all cartons, with:

- `has_next()` (C++, Java, JavaScript: `hasNext`): is any book still to be catalogued?
- `next()`: returns the next book code and catalogues it, or `-1` if there is none.
- `skip()`: take the carton that **directly** holds the next book, and throw away all that is still left in it, including inner cartons. Returns `1`, or `0` if there is no next book. Skipping in carton `1` throws away everything.

The program prints one answer for each operation; `has_next` prints `1` or `0`. In C, write `reader_new`, `reader_has_next`, `reader_next` and `reader_skip`.
