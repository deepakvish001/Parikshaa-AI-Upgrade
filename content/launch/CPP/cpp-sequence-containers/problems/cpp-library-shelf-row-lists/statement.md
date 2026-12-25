A school library has `n` shelves, numbered `1` to `n`. Every shelf is a row of book codes from left to right, and each row can have its own length. All shelves are empty at the start.

**Write these four functions** on `vector<vector<int>>& shelves` (shelf `r` is `shelves[r - 1]`):

- `void shelve(shelves, r, code)`: put the book at the right end of shelf `r`.
- `void takeLast(shelves, r)`: remove the rightmost book of shelf `r`. If the shelf is empty, do nothing.
- `int bookAt(shelves, r, c)`: the code at place `c` of shelf `r`, counting from `1`, or `-1` if there is no such place.
- `void shiftShelf(shelves, a, b)`: move all books of shelf `a` to the right end of shelf `b`, in the same order. Shelf `a` becomes empty. If `a` equals `b`, nothing changes.

The program around them is written for you. It makes the shelves, calls your functions and prints.
