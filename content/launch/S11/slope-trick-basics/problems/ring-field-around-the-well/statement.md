`n` plots form a **circle**: plot `i` is next to plot `i+1`, and plot `n` is next to plot `1`. Plot `i` is at height `a_i` cm. Give every plot a new whole-number height `h_i`. **Find the smallest sum of `|h_i - a_i|`.**

- `|h_i - h_{i+1}| ≤ g_i` for every `i < n`.
- `|h_n - h_1| ≤ g_n`.
- Changing one plot by 1 cm costs `1` unit of diesel, so this sum is the total diesel.

Write the function `ringCost(a, g)` (in Python and C: `ring_cost`) that returns this cost.
