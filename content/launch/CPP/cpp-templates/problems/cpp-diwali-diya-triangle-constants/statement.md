For Diwali a society lays diyas in a triangle: the first row has `1` diya, the second `2`, and row number `r` has `r`. The planning sheet is fixed before the program ever runs, so some of its numbers must be **known to the compiler**.

**Write two function templates that work at compile time**, for `T` equal to `int` or `long long`:

- `diyasNeeded<T>(rows)` returns, as a `T`, the number of diyas in a triangle of `rows` rows.
- `rowsFrom<T>(diyas)` returns, as a `T`, the largest number of complete rows that can be laid with `diyas` diyas.

The program around them is written for you. It uses their results as array sizes and as template arguments, which only works for `constexpr` functions. It also calls them with values read at run time. `diyas` can be as large as `10^18`, so trying one row after another is too slow.
