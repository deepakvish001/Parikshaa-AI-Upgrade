A register has `n` lines; line `i` holds the customer number `c[i]`.

Each of `q` questions gives two customer numbers `x` and `y`: in how many ways can we pick **a line of `x` and a later line of `y`**? That is, count the pairs `i < j` with `c[i] = x` and `c[j] = y`.

The two numbers may be equal, and a customer may have no line at all.

**Answer all `q` questions.**

Write the function `countBefore(n, c, queries)` (in Python and C: `count_before`) that returns the answers in order.
