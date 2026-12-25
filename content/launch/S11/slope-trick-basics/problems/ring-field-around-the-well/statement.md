A farm near Latur has `n` plots in a **circle** around a well. Plot `i` is next to plot `i+1`, and plot `n` is next to plot `1`. Plot `i` is now at height `a_i` cm.

A tractor gives every plot a new whole-number height `h_i`. Neighbouring plots must not differ too much: `|h_i - h_{i+1}| ≤ g_i` for every `i < n`, and `|h_n - h_1| ≤ g_n`. Changing one plot by 1 cm costs `1` unit of diesel.

**Find the smallest total diesel**, that is the smallest sum of `|h_i - a_i|`.

Write the function `ringCost(a, g)` (in Python and C: `ring_cost`) that returns this cost.
