The sea near an island is a rectangle from `(0, 0)` to `(W, H)`. There are `n` harbours at different points. Harbour `i` is at `(x[i], y[i])`, charges a landing fee `f[i]`, and has `own[i] = 1` if our cooperative runs it, else `0`.

A boat with a catch at point `p` pays fuel equal to the **square** of the straight distance to a harbour, plus that harbour's fee. It always goes to the harbour with the smallest total.

**Find the total area of the rectangle from which boats go to one of our harbours.**

Write the function `coopArea(W, H, harbours)` (in Python and C: `coop_area`) that returns the area.
