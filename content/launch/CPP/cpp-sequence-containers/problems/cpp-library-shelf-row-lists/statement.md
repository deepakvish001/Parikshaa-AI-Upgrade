Write four functions on `vector<vector<int>>& shelves`, rows of book codes of different lengths. There are `n` shelves; shelf `r` (from `1`) is `shelves[r - 1]`. All start empty.

- `void shelve(shelves, r, code)`: put the book at the right end of shelf `r`.
- `void takeLast(shelves, r)`: remove the rightmost book of shelf `r`; do nothing if empty.
- `int bookAt(shelves, r, c)`: the code at place `c` of shelf `r`, counting from `1`, or `-1` if there is no such place.
- `void shiftShelf(shelves, a, b)`: move all books of shelf `a` to the right end of shelf `b`, in the same order. Shelf `a` becomes empty. If `a` equals `b`, nothing changes.

The rest is written: it makes the shelves, calls your functions and prints.
