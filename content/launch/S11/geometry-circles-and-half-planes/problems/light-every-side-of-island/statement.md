The island of Kela Dweep is a convex polygon with `n` straight sides of high black cliff. Lighthouse officer Asha has `m` light-boats anchored around it, boat `j` at the point `(x_j, y_j)`. She wants to switch on some of them so that every side of the island is lit.

A boat lights a side only if it is **strictly on the sea side of the straight line through that side**. Then it lights the whole side. A boat exactly on that line does not light the side. So a boat on the shore or on the island lights nothing.

**Find the smallest number of boats to switch on so that every side is lit by at least one of them, or `-1` if even all `m` boats are not enough.**

Write the function `fewestLamps(island, boats)` (in Python and C: `fewest_lamps`) that returns this number.
