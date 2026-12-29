Write the class template `Grid<T, R, C>`, a table of `R` rows and `C` columns of type `T`.

- A new grid holds `T{}` in every cell (0 for numbers, empty string for `string`).
- `T& at(int r, int c)` and `const T& at(int r, int c) const`: the cell in row `r`, column `c` (from 0).
- `Grid<T, C, R> flip() const`: the table with rows and columns swapped.
- `a * b`, with `a` a `Grid<T, R, C>` and `b` a `Grid<T, C, K>`, returns a `Grid<T, R, K>`. Cell `(i, k)` is the sum of `a.at(i, j) * b.at(j, k)` over all `j`.

Wrong shapes must not compile.

The program keeps `Q` (how many of each of 4 props each of 3 scenes needs), `P` (the price of each of the 4 props at each of 2 shops) and `S` (names, 2 rows by 3 columns), reads commands and prints the tables.
