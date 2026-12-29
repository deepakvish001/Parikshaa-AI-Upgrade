**Count the different strings a row of letter tiles can show, `s` itself included, modulo `998244353`.** Every tile can show each of the first `k` small letters.

In one move you pick a tile that is not at an end and whose **left and right neighbours show the same letter**. That tile may change to any of the `k` letters, including the neighbours' letter.

For example, in `cat` nothing can change. In `cac` with `k = 3` the middle tile can become `a`, `b` or `c`.

Any number of moves may be made, also none.

Write `countRows(k, s)` (in Python and C: `count_rows`) that returns this number for one row.
