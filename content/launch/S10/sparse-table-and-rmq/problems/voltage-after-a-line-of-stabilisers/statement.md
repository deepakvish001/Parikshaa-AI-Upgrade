There are `n` boxes in a row. Box `i` has three numbers `d[i]`, `lo[i]` and `hi[i]`. When voltage `x` enters it, the box first adds `d[i]`. Then:

- if the result is below `lo[i]`, the output is `lo[i]`;
- if it is above `hi[i]`, the output is `hi[i]`;
- otherwise the output is the result.

**For each test `(l, r, v)`, find the voltage that leaves box `r`** when voltage `v` is fed into box `l` and goes through the boxes `l, l+1, ..., r`, in that order. The boxes never change.

Write the function `finalVoltage(boxes, queries)` (in Python and C: `final_voltage`) that returns one voltage per query, in order.
