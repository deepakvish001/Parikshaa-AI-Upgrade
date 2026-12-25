A toy maker in Channapatna has made `2 · k · k` brass tops. The weights go up in equal steps: the lightest weighs `a` grams, the next one `a + d`, then `a + 2d`, and so on up to `a + (2 · k · k - 1) · d`.

They go to `k` shops, one crate for each shop. No shop may feel cheated, so all crates must agree in three things:

- the number of tops, so `2 · k` tops in each crate;
- the total weight;
- the **total spin**, which is the sum of the squares of the weights.

**Split all the tops into `k` such crates.** This is possible for every allowed input. If there are several ways, print any one of them.

Write the function `equalCrates(k, a, d)` (in Python and C: `equal_crates`) that returns the crates.
