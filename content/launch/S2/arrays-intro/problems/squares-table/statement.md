On Sports Day at a school in Indore, the PT teacher, Mr. Sandhu, plans a big drill. Block number `k` is a square of students: `k` rows with `k` students in each row, so block `k` has `k × k` students. Block 1 has 1 student, block 2 has 4, block 3 has 9, and so on, up to block `n`.

Students keep asking him the same kind of question: "How many students are in block `k`?" He does not want to multiply every time. He writes a table once and reads each answer from it.

**Build the table of squares for blocks 1 to `n`, then answer `q` questions from the table.**

Write two functions:

- `fillSquares(sq)` gets an array `sq` of size `n` and fills box `i` with the number of students in block `i + 1`, that is `(i + 1) × (i + 1)`;
- `kthSquare(sq, k)` returns the number of students in block `k`, read from the table.

Block numbers start at 1, but boxes start at 0: block `k` is in box `k - 1`.

A square can be as big as `100000 × 100000 = 10000000000`, which does **not** fit in a 32-bit `int`. Use `long long` in C++ and `long` in Java.
