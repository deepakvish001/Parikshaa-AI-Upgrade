Convert 0/1 masks to and from **runs**, and compare two masks from their runs alone.

Read the mask **column by column** (each column top to bottom). Write the length of each stretch of equal values; the first number counts **0s**, then 1s, then 0s, in turn. If the first pixel is 1, the first number is `0`. For example rows `0 1 1` and `0 1 0` read as `0 0 1 1 1 0`, runs `2 3 1`.

**Write three functions.**

1. `to_runs(mask)`: `mask` `(H, W)`. Return its runs as a 1-D array. Only the first number may be `0`; runs end at the last real stretch.
2. `to_mask(runs, H, W)`: return the 0/1 mask `(H, W)`.
3. `compare_runs(a, b)`: run arrays of two masks of the **same** size. Return the number of 1s in the first, in the second, in both, and

$$\text{IoU} = \frac{\text{pixels that are 1 in both}}{\text{pixels that are 1 in at least one}}$$

which is `1` if neither has a 1.

In runs given to `to_mask` and `compare_runs` a `0` may stand **anywhere** (`3 0 2` is five 0s). Masks in `compare_runs` can have $10^{12}$ pixels, too many to unpack. Do not change the inputs.
