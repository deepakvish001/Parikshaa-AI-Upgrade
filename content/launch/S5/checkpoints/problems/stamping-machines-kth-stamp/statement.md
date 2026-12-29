Find the time and machine of the `k`-th stamp made by `n` machines.

Machine `i` (numbered `1` to `n`) stamps first at second `a`. The wait before its next stamp is `d` seconds, and **after every wait the next wait is `g` seconds longer**. So it stamps at `a`, `a + d`, `a + d + (d + g)`, `a + d + (d + g) + (d + 2g)`, and so on.

All stamps are listed in order of time; stamps at the same second are listed by machine number, smallest first.

**Return the second and the machine of the `k`-th stamp in this list.**

Write the function `kthStamp(k, machines)` (in Python and C: `kth_stamp`).
