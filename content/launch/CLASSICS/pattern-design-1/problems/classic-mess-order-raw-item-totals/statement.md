Multiply two very large tables that are almost all zeros, and report the non-zero cells of the result.

- Table `A` has `r` rows (hostels) and `m` columns (dishes): `A[i][k]` is the change in plates of dish `k` for hostel `i`.
- Table `B` has `m` rows (dishes) and `c` columns (raw items): `B[k][j]` is the change in stock of item `j` for one plate of dish `k`.

Values can be negative. Almost every cell of both tables is `0`, so you get only the non-zero cells.

**Find the table `C` with `r` rows and `c` columns, where `C[i][j]` is the sum of `A[i][k] * B[k][j]` over all `k`, and report its non-zero cells.** List them by row, and inside a row by column. A cell whose terms add up to `0` is not listed.

Write the function `multiply(r, m, c, a, b)`. `a` and `b` are lists of `(row, column, value)`; return such a list for `C`.
