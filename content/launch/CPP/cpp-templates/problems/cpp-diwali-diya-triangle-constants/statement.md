Write two function templates that **work at compile time**, for `T` equal to `int` or `long long`. Diyas are laid in a triangle: the first row has `1` diya, the second `2`, and row number `r` has `r`.

- `diyasNeeded<T>(rows)`: return, as a `T`, the number of diyas in a triangle of `rows` rows.
- `rowsFrom<T>(diyas)`: return, as a `T`, the largest number of complete rows that can be laid with `diyas` diyas.

The program uses the results as array sizes and template arguments, which only works for `constexpr` functions. It also calls them with values read at run time. `diyas` can be as large as `10^18`, so trying one row after another is too slow.
