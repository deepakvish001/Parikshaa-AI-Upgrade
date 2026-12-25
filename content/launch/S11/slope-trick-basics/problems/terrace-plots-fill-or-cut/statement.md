A farmer in Nashik has `n` plots in a row along one field channel. Water enters at plot `1` and must flow towards plot `n`. Plot `i` now has height `a_i` cm.

The new heights must **never rise** as you go from plot `1` to plot `n`. Equal heights are fine. Raising plot `i` by 1 cm costs `up_i` rupees, because soil has to be bought. Lowering plot `i` by 1 cm costs `down_i` rupees, because a tractor has to cut it. A new height is any whole number.

**Find the smallest total cost.**

Write the function `levelCost(a, up, down)` (in Python and C: `level_cost`) that returns this cost.
