A network is a tree of `n` reaches: reach `1` is the root, and every other reach `i` takes water from its **feeder** `p_i`. The water level in reach `i` is `a_i` cm. The new level of reach `i` must be **at least `d_i` cm below** the new level of its feeder. **Find the smallest total work.**

- Raising or lowering one reach by 1 cm costs `1` unit of work.
- New levels are whole numbers, and they may be negative.

Write the function `branchCost(a, p, d)` (in Python and C: `branch_cost`) that returns this work. Arrays are 0-indexed: `a[i-1]`, `p[i-1]`, `d[i-1]` belong to reach `i`, and `p[0]`, `d[0]` are `0`.
