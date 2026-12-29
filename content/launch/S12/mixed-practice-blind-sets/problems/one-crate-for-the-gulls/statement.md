**Count the fair lots.** A lot is counted once, however many crates could be thrown. Lots at different places are different.

- `n` crates stand in a row. Crate `i` weighs `a[i]` kilos.
- A **lot** is any non-empty run of neighbouring crates.
- **Exactly one** crate of the lot is thrown away, and then the total weight of the remaining crates of the lot must divide by `m`.
- A lot is **fair** if some choice of the thrown crate makes this happen.
- If nothing remains, the total is `0`, which divides by `m`.

Write the function `fairLots(m, a)` (in Python and C: `fair_lots`) that returns this count.
