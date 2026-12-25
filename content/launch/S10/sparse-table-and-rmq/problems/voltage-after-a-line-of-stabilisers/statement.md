A supply line has `n` stabiliser boxes in a row. Box `i` has three numbers `d[i]`, `lo[i]` and `hi[i]`. When voltage `x` enters it, the box first adds `d[i]`. If the result is below `lo[i]`, the output is `lo[i]`; if it is above `hi[i]`, the output is `hi[i]`; otherwise the output is the result.

A tester feeds voltage `v` into box `l`. It goes through the boxes `l, l+1, ..., r`, in that order.

**For each test `(l, r, v)`, find the voltage that leaves box `r`.** The boxes never change.

Write the function `finalVoltage(boxes, queries)` (in Python and C: `final_voltage`) that returns one voltage per query, in order.
