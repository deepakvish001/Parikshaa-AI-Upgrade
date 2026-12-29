An island is a convex polygon with `n` straight sides. There are `m` light-boats, boat `j` at `(x_j, y_j)`.

A boat lights a side only if it is **strictly on the sea side of the straight line through that side**; then it lights the whole side. A boat exactly on that line does not light it, so a boat on the shore or on the island lights nothing.

**Find the smallest number of boats to switch on so that every side is lit by at least one of them, or `-1` if even all `m` boats are not enough.**

Write the function `fewestLamps(island, boats)` (in Python and C: `fewest_lamps`) that returns this number.
