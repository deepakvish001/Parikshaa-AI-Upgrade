The school farm is a plot of `rows` rows with `5` beds in each, and each bed holds some saplings. The program keeps it as `int plot[rows][5]`. It also keeps the total of every row, of every column, and of the whole plot, so that it can print any of them at once.

**Write these two functions.** Both receive the plot as `int (*plot)[5]`.
- `void first_count(int (*plot)[5], int rows, int row_total[], int col_total[], int *all)` fills the totals for the plot as it is. All totals are `0` when it is called.
- `void replant(int (*plot)[5], int rows, int r, int c, int v, int row_total[], int col_total[], int *all)` sets the bed in row `r`, column `c` (both from `0`) to `v` saplings and keeps every total right.

The program reads, calls them and prints from your totals. There are many changes.
