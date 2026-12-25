A factory in Rajkot has `n` stamping machines, numbered `1` to `n`. Machine `i` makes its first stamp at second `a`. The wait before its next stamp is `d` seconds. Machines tire, so **after every wait the next wait is `g` seconds longer**.

So machine `i` stamps at `a`, `a + d`, `a + d + (d + g)`, `a + d + (d + g) + (d + 2g)`, and so on.

All stamps are listed in order of time. Stamps at the same second are listed by machine number, smallest first. **Find the second and the machine of the `k`-th stamp in this list.**

Write the function `kthStamp(k, machines)` (in Python and C: `kth_stamp`).
