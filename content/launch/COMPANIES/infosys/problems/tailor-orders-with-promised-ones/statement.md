A tailor has `n` orders. Order `i` needs `d_i` minutes of stitching and must be finished by minute `D_i`, counted from now (minute `0`). The tailor stitches one order at a time and finishes each one he starts.

Some orders are **promised** (`m_i = 1`): every one of them **must** be accepted and finished on time. The other orders may be accepted or refused.

**Accept as many orders as possible (promised ones included). Among all ways with that many orders, make the total stitching time as small as possible.** If even the promised orders cannot all be on time, the answer is `-1`.

Write the function `planOrders(n, d, D, m)` (in Python and C: `plan_orders`) that returns the count and the total time.
