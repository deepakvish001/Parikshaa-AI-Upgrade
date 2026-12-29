Find the least total movement needed to serve all aircraft in order.

- `n` aircraft use one jet bridge, one after another. Aircraft `i` needs the bridge end at a height from `l_i` to `r_i` cm, both included.
- Moving it `1` cm up or down uses `1` unit of power.
- Before the first aircraft, the bridge may be set at **any** height for free. After an aircraft leaves, it stays where it is.

**Find the least power to serve all `n` aircraft in order.**

Write the function `leastMovement(low, high)` (in Python and C: `least_movement`).
