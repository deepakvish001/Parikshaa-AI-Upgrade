After each new stall arrives, find the smallest possible total walk of all buyers.

The row has a gate at its **left** end and a gate at its **right** end. Stalls arrive one by one. Stall `i` is `w[i]` metres wide. Every day `a[i]` buyers for it enter from the left gate and `b[i]` from the right gate.

The stalls stand side by side with no gaps. A buyer walks from their gate past **all the stalls between the gate and their stall**, and stops where their stall begins on that side. So the walk is the total width of those stalls.

After each arrival, all stalls present may be put in any order. **For every `i`, print the smallest total walk when only the first `i` stalls are present.**

Write the function `rowCosts(w, a, b)` (in Python and C: `row_costs`) that returns the `n` totals.
