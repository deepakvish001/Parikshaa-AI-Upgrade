`n` plots stand in a row, and plot `i` has height `a_i` cm. The new heights must **never rise** as you go from plot `1` to plot `n`; equal heights are fine. **Find the smallest total cost.**

- Raising plot `i` by 1 cm costs `up_i` rupees.
- Lowering plot `i` by 1 cm costs `down_i` rupees.
- A new height is any whole number.

Write the function `levelCost(a, up, down)` (in Python and C: `level_cost`) that returns this cost.
