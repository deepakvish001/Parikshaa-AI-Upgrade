`n` earrings hang in a row, each with a **design number**. For each of `q` stretches from position `l` to `r`, find which designs are left over.

Equal designs inside the stretch are paired up as far as possible. A design is **left over** if it occurs an odd number of times in the stretch.

**For each stretch print `0` if no design is left over, the design number if exactly one design is left over, and `-1` if two or more designs are left over.**

Write the function `lonelyDesigns(n, design, q, queries)` (in Python and C: `lonely_designs`) that returns the `q` answers in order.
