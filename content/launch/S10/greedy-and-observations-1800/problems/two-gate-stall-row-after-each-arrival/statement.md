A new mandi lane has a gate at its **left** end and a gate at its **right** end. Vegetable stalls arrive one by one. Stall `i` is `w[i]` metres wide. Every day `a[i]` buyers for it enter from the left gate and `b[i]` buyers for it enter from the right gate.

The stalls stand side by side in one row with no gaps. A buyer walks from her gate past **all the stalls between the gate and her stall**, and stops where her stall begins on her side. So her walk is the total width of those stalls.

**After each new stall arrives, the manager may put all stalls present in any order. For every `i`, print the smallest possible total walk of all buyers when only the first `i` stalls are present.**

Write the function `rowCosts(w, a, b)` (in Python and C: `row_costs`) that returns the `n` totals.
