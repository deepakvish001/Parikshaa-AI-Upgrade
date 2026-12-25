The school bus has `r` rows of seats, and the rows are not equally long (a row may even have no seat). Each seat holds the number of tiffin boxes of the child on it, `0` if it is empty. The program keeps one pointer for each row in `rows` and its number of seats in `len`. The rows can lie anywhere in memory, not one after another.

Seats are counted row by row from the first row, starting at `1`: all seats of row 1, then all of row 2, and so on.

**Write these two functions.**
- `int *kth_seat(int *rows[], const int len[], int r, int k)` returns the address of seat number `k` in this count, or `NULL` if the bus has fewer than `k` seats.
- `int column_total(int *rows[], const int len[], int r, int c)` returns the sum of seat number `c` (from `1`) over all rows that have at least `c` seats.

The program calls them, writes through your address, and prints.
