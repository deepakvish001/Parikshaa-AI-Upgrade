A dosa counter has a list of `n` orders in the order they came; order `i` is worth `a[i]` rupees.

The owner looks at a **shift**: any non-empty stretch of consecutive orders. Inside a shift two helpers take turns: **Meena** serves the first order of the shift, **Raju** the second, Meena the third, and so on. The turns start again with Meena in every shift.

A shift is **special** when Meena's total minus Raju's total is exactly `D`. `D` can be negative or zero.

**Print how many shifts are special, and the number of orders in the longest special shift** (`0` if there is none).

Write the function `fairShifts(n, d, a)` (in Python and C: `fair_shifts`).
