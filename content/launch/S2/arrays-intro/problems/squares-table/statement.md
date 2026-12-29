**Build a table of squares for blocks 1 to `n`, then answer `q` questions from it.**

Block `k` has `k × k` students: block 1 has 1, block 2 has 4, block 3 has 9, and so on.

Write two functions:

- `fillSquares(sq)` gets an array `sq` of size `n` and fills box `i` with `(i + 1) × (i + 1)`;
- `kthSquare(sq, k)` returns the number of students in block `k`, read from the table.

Block numbers start at 1 but boxes at 0: block `k` is in box `k - 1`.

A square can be `100000 × 100000 = 10000000000`, which does **not** fit in a 32-bit `int`. Use `long long` in C++ and `long` in Java.
