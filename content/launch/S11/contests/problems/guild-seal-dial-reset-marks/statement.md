A dial shows a number from `1` to `p - 1`, where `p` is a **prime**. Today it shows `x`. **What number does it show after `T` nights?**

The dial has `k` **marks**. Mark `i` is a pair `s_i`, `t_i`, and all `s_i` are different. Every night exactly one thing happens to the number `v` on the dial:

- if `v` equals some `s_i`, the dial is set to `t_i`;
- otherwise the dial changes to `(v · a) mod p`.

Write the function `dialAfter(p, a, x, T, marks)` (in Python and C: `dial_after`) that returns that number. `T` can be as large as `10^18`.
