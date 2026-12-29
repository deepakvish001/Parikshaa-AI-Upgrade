You get `n` order values `a[i]` and a number `D`. **Print how many shifts are special, and the number of orders in the longest special shift** (`0` if there is none).

- A **shift** is any non-empty stretch of consecutive orders.
- Inside a shift two helpers take turns: **Meena** serves the first order, **Raju** the second, Meena the third, and so on. Every shift starts again with Meena.
- A shift is **special** when Meena's total minus Raju's total is exactly `D`. `D` can be negative or zero.

Write the function `fairShifts(n, d, a)` (in Python and C: `fair_shifts`).
