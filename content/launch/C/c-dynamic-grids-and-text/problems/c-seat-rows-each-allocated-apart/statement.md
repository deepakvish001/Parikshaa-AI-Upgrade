Write four functions for `r` rows of `c` seats, where **every row is its own block of memory**.

Each seat holds the chest number of the child sitting there, or `0` if it is empty.

- `int **make_seats(int r, int c)`: allocate an array of `r` row pointers, then allocate each row separately with `c` seats, all `0`. Return the array.
- `void swap_rows(int **seats, int c, int a, int b)`: rows `a` and `b` exchange their places.
- `int row_total(int **seats, int c, int i)`: the sum of row `i`.
- `void free_seats(int **seats, int r)`: free every row, then the array.

The program around them is written for you. To empty a row it calls `free` on that one row itself and puts a new empty row in its place.
