An irrigation network near Sangli is a tree of `n` channel reaches. Reach `1` starts at the dam. Every other reach `i` takes its water from one reach `p_i`, its **feeder**. The water level in reach `i` is `a_i` cm now.

Water flows only downhill. So the new level of reach `i` must be **at least `d_i` cm below** the new level of its feeder. Raising or lowering one reach by 1 cm costs `1` unit of work. New levels are whole numbers, and they may be negative.

**Find the smallest total work.**

Write the function `branchCost(a, p, d)` (in Python and C: `branch_cost`) that returns this work. Arrays are 0-indexed: `a[i-1]`, `p[i-1]`, `d[i-1]` belong to reach `i`, and `p[0]`, `d[0]` are `0`.
