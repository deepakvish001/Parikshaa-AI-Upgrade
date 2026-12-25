Gate 7 has one jet bridge. Today `n` aircraft will use it, one after another, in the given order. The door of aircraft `i` can be reached only if the end of the bridge is at a height from `l_i` to `r_i` centimetres, both included.

Moving the end of the bridge up or down by `1` centimetre uses `1` unit of power. Before the first aircraft arrives, the night crew can set the bridge at **any** height you like, and this uses no power from today's count. After an aircraft leaves, the bridge stays where it is.

**Find the least power the bridge needs to serve all `n` aircraft in order.**

Write the function `leastMovement(low, high)` (in Python and C: `least_movement`).
