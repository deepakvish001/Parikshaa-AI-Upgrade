Design a cache of fixed size that removes the least recently used entry when it is full.

A board holds slips, each saying on which shelf one book is. It has room for only `capacity` slips.

- `lookUp(book)`: return the shelf written for this book, or `-1` if the board has no slip for it.
- `write(book, shelf)`: if the book already has a slip, change its shelf. Otherwise put up a new slip. If the board is full, first throw away the slip that has gone **unused for the longest time**.

A slip is **used** when it is put up, when its shelf is changed, and when `lookUp` finds it. A `lookUp` that returns `-1` uses nothing.

**Write the class `BoardSlips`** with the constructor `BoardSlips(capacity)` and these two methods, each in O(1) average time. In Python and C the method names are `look_up` and `write` (C: `board_new`, `board_look_up`, `board_write`).
