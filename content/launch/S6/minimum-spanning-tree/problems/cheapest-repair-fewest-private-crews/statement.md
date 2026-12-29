Choose roads that connect all `n` villages at the smallest total cost, using as few private contractors as possible.

There are `m` damaged roads. Each has one quote:

- its repair cost `c`;
- `t`: `t = 0` means the panchayat's own crew does it, `t = 1` means a private contractor.

Every village must be reachable from every other village. First, the **total cost must be as small as possible**. Second, among all plans with that cost, take the **fewest private roads**.

**Find that total cost and that number of private roads.** If the villages cannot all be connected, the answer is `-1`.

Write the function `bestPlan(n, roads)` (in Python and C: `best_plan`) that returns both.
