Read books from nested cartons one at a time, with a way to throw away the current carton.

Carton `1` is the outer carton. Each carton holds a row of things: a book (a positive code) or another carton (written `-j` for carton `j`). Books are read in order: go through a row from the front, and when you meet a carton, finish everything inside it before the next thing. A carton may be empty.

**Write the class `CartonReader`,** built from the rows of all cartons, with:

- `has_next()` (C++, Java, JavaScript: `hasNext`): is any book still left?
- `next()`: returns the next book code and consumes it, or `-1` if there is none.
- `skip()`: take the carton that **directly** holds the next book, and throw away all that is still left in it, including inner cartons. Returns `1`, or `0` if there is no next book. Skipping in carton `1` throws away everything.

The program prints one answer for each operation; `has_next` prints `1` or `0`. In C, write `reader_new`, `reader_has_next`, `reader_next` and `reader_skip`.
