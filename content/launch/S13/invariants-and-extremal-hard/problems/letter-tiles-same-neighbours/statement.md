A toy maker sells a row of letter tiles. Every tile can show each of the first `k` small letters of the alphabet. The row now shows the string `s`.

A child plays with the row. In one move the child picks a tile that is not at an end of the row and whose **left and right neighbours show the same letter**. Then this tile may be changed to any of the `k` letters. The letter of the neighbours is allowed too.

For example, in `cat` nothing can be changed. In `cac` with `k = 3` the middle tile can become `a`, `b` or `c`.

The child can make as many moves as it likes, also none.

**Find how many different strings the row can show**, `s` itself included, modulo `998244353`.

Write the function `countRows(k, s)` (in Python and C: `count_rows`) that returns this number for one row.
