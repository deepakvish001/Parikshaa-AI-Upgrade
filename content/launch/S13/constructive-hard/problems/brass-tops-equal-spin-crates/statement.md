**Split all the tops into `k` crates that agree in the number of tops, the total weight and the total spin.** If there are several ways, print any one of them.

- There are `2 · k · k` tops. Their weights are `a`, `a + d`, `a + 2d`, and so on up to `a + (2 · k · k - 1) · d` grams.
- Every crate has `2 · k` tops.
- All crates have the same total weight.
- The **total spin** is the sum of the squares of the weights, and it is the same in all crates.
- This is possible for every allowed input.

Write the function `equalCrates(k, a, d)` (in Python and C: `equal_crates`) that returns the crates.
