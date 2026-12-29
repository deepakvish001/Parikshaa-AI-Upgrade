**Write two functions** for bus seats kept in `r` rows of different lengths (a row may have no seat). `rows` has one pointer per row and `len` its number of seats; the rows can lie anywhere in memory. Each seat holds a child's number of tiffin boxes, `0` if empty.

Seats are counted row by row from the first row, starting at `1`: all seats of row 1, then all of row 2, and so on.

- `int *kth_seat(int *rows[], const int len[], int r, int k)` returns the address of seat number `k` in this count, or `NULL` if the bus has fewer than `k` seats.
- `int column_total(int *rows[], const int len[], int r, int c)` returns the sum of seat number `c` (from `1`) over all rows that have at least `c` seats.

The program calls them, writes through your address, and prints.
