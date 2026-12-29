Choose the order of closing stalls so that the heaviest load carried by any one owner is smallest.

There are `n` stalls and `m` shade sheets. Sheet `j` is tied between stalls `u` and `v` and weighs `w`. Stall `i` also has `h[i]` kilos of its own vegetables.

Stalls close **one at a time**. The owner of the closing stall carries their own `h[i]` kilos, plus **every sheet still tied to the stall**. Those sheets are taken away, so the owner at the other end does not carry them later.

**Print the smallest possible heaviest load.**

Write the function `worstLoad(h, sheets)` (in Python and C: `worst_load`).
