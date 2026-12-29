**Find values `x` that turn `a` into `b` with the smallest effort, or say that no values work.** If several answers have the smallest effort, any one is accepted.

- `n` plates stand in a **circle**. Plate `i` has `a[i]` laddoos and must end with `b[i]`.
- Pair `i` is plates `i` and `i+1`, and pair `n` is plates `n` and `1`.
- For each pair `i` you choose one integer `x[i]`, which is added to **both** plates of the pair (a negative number takes laddoos away).
- Only the final counts matter.
- The **effort** is `|x[1]| + |x[2]| + ... + |x[n]|`.

Write the function `ladlePlan(n, a, b)` (in Python and C: `ladle_plan`) that returns the `n` values.
