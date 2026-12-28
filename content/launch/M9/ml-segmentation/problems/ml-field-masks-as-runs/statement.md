A satellite picture can have a million rows and a million columns. Its field masks (1 is field, 0 is not) are never stored pixel by pixel. They are stored as **runs**.

Read the mask **column by column**: the first column from top to bottom, then the second column, and so on. Write down how long each stretch of equal values is. The first number always counts **0s**, the second counts 1s, the third 0s again, and so on in turn. If the very first pixel is a 1, the first number is `0`.

For example the mask with rows `0 1 1` and `0 1 0` is read as `0 0 1 1 1 0`, and its runs are `2 3 1`.

**Write three functions.**

1. `to_runs(mask)`: `mask` is an integer array of shape `(H, W)`. Return its runs as a 1-D array. Only the first number may be `0`, and the runs end with the last stretch that is really there.
2. `to_mask(runs, H, W)`: the way back. Return the mask as an array of 0 and 1 of shape `(H, W)`.
3. `compare_runs(a, b)`: two 1-D arrays of runs of two masks of the **same** size. Return four things: the number of 1s in the first mask, the number of 1s in the second, the number of pixels that are 1 in both, and the IoU, which is

$$\text{IoU} = \frac{\text{pixels that are 1 in both}}{\text{pixels that are 1 in at least one}}$$

If neither mask has a 1, the IoU is `1`.

The runs given to `to_mask` and `compare_runs` come from many tools, so a `0` may stand **anywhere** in them: `3 0 2` is five 0s. The masks behind `compare_runs` can have $10^{12}$ pixels, far too many to unpack. Do not change the inputs.
