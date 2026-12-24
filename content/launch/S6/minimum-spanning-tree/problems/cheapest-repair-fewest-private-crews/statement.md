A district has `n` villages and `m` damaged roads. Each road has one quote: its repair cost `c` and who will do the work. If `t = 0` it is the panchayat's own crew, and if `t = 1` it is a private contractor.

The district wants every village to be reachable from every other village. First, the **total cost must be as small as possible**. Second, among all plans with that smallest cost, it wants the **fewest roads done by private contractors**.

**Find that total cost and that number of private roads.** If the villages cannot all be connected, the answer is `-1`.

Write the function `bestPlan(n, roads)` (in Python and C: `best_plan`) that returns both.
