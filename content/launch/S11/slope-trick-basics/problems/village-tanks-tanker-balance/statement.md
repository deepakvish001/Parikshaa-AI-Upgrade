`n` villages stand on one road in Marathwada, numbered `1` to `n`. The road from village `i` to village `i+1` is `g_i` km long. In summer, the district office moves water between village tanks by tanker.

For village `i` you choose a whole number `t_i` with `lo_i ≤ t_i ≤ hi_i`. If `t_i > 0`, the village **sends out** `t_i` tanker loads. If `t_i < 0`, it **receives** `-t_i` loads. A negative `hi_i` means the village must receive water. A positive `lo_i` means its tank would overflow unless it sends water.

Every load sent must be received by some village, so all the `t_i` add up to `0`. Moving one load over one km costs `1` unit of diesel.

**Find the smallest total diesel, or `-1` if no choice of `t_i` adds up to `0`.**

Write the function `tankerCost(lo, hi, g)` (in Python and C: `tanker_cost`) that returns this number.
