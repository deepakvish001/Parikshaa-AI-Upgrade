A film unit keeps three tables. `Q` says how many of each of 4 props each of 3 scenes needs. `P` says the price of each of the 4 props at each of 2 shops. `S` is a call sheet of names with 2 rows and 3 columns.

**Write the class template `Grid<T, R, C>`**, a table of `R` rows and `C` columns of type `T`:
- A new grid holds `T{}` in every cell (0 for numbers, an empty string for `string`).
- `T& at(int r, int c)` and `const T& at(int r, int c) const` give the cell in row `r`, column `c` (from 0).
- `Grid<T, C, R> flip() const` returns the table with rows and columns swapped.
- `a * b`, where `a` is a `Grid<T, R, C>` and `b` is a `Grid<T, C, K>`, returns a `Grid<T, R, K>`. Its cell `(i, k)` is the sum of `a.at(i, j) * b.at(j, k)` over all `j`.

Wrong shapes must not compile. The program around the class reads the commands and prints the tables.
