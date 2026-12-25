Kanta the goldsmith has hung `n` single earrings in a row. Each earring has a **design number**. Two earrings of the same design make a pair.

A buyer points at the stretch from position `l` to position `r`. Kanta pairs up equal designs inside this stretch as far as possible. A design is **left over** if it occurs an odd number of times in the stretch.

**For each stretch print `0` if no design is left over, the design number if exactly one design is left over, and `-1` if two or more designs are left over.**

Write the function `lonelyDesigns(n, design, q, queries)` (in Python and C: `lonely_designs`) that returns the `q` answers in order.
