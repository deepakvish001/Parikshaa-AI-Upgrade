The island's fish auction keeps `n` crates in a row. Crate `i` weighs `a[i]` kilos. A **lot** is any non-empty run of neighbouring crates.

`m` fishing families share a lot by custom: first **exactly one** crate of the lot is thrown to the gulls, and then the total weight of the remaining crates of the lot must divide by `m`. A lot is **fair** if some choice of the thrown crate makes this happen. If nothing remains, the total is `0`, which divides by `m`.

**Count the fair lots.** A lot is counted once, however many crates could be thrown. Lots at different places are different.

Write the function `fairLots(m, a)` (in Python and C: `fair_lots`) that returns this count.
