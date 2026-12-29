`n` villages stand on one road, numbered `1` to `n`, and the road from village `i` to `i+1` is `g_i` km long. For village `i` choose a whole number `t_i` with `lo_i ≤ t_i ≤ hi_i`. **Find the smallest total diesel, or `-1` if no choice of `t_i` adds up to `0`.**

- If `t_i > 0`, the village **sends out** `t_i` tanker loads. If `t_i < 0`, it **receives** `-t_i` loads.
- So a negative `hi_i` means the village must receive water, and a positive `lo_i` means it must send.
- Every load sent must be received, so all the `t_i` add up to `0`.
- Moving one load over one km costs `1` unit of diesel.

Write the function `tankerCost(lo, hi, g)` (in Python and C: `tanker_cost`) that returns this number.
