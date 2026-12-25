A small library keeps one shelf of books in a row, from left to right. The librarian gets requests one by one.

**Write the function `handle(shelf, cmd)`** that changes the list `shelf` as one request says. `cmd` is a list of words:

- `["ADD", t]`: put book `t` at the right end.
- `["PUT", i, t]`: put book `t` so that it gets index `i` (the left end is index `0`). If `i` is larger than the number of books, it goes to the right end. `i` is a string of digits.
- `["TAKE"]`: take away the rightmost book. If the shelf is empty, do nothing.
- `["DROP", t]`: take away the leftmost copy of `t`. If `t` is not there, do nothing.
- `["BOX", t1, t2, ...]`: put all these books at the right end, in this order. There may be none.

The function returns nothing. The program around it is written for you and reads **the same list** after every request.
