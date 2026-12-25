A prisoner passes notes out of a holding cell as **paper rings**. A ring has `n` places in a circle, and each place holds one of `k` letters, numbered `0` to `k-1`.

The officer who reads them knows two tricks. The ring may arrive **turned** by any number of places. Also, every letter may have been **shifted** by the same amount `c`: letter `x` becomes `(x + c) mod k`. So two rings carry the **same message** if one can be made from the other by turning it, shifting its letters, or both. A ring is never flipped over.

**Count the different messages for each given `n` and `k`, modulo `1000000007`.**

Write the function `ringCount(n, k)` (in Python and C: `ring_count`).
