Compute IoU and GIoU for every pair of boxes from two lists.

A box is `x1, y1, x2, y2` (`x1 <= x2`, `y1 <= y2`), area $(x_2 - x_1) \cdot (y_2 - y_1)$. For a pair:

- $I$: the area inside both, 0 if they do not meet;
- $U$: the two areas added, minus $I$;
- $E$: the area of the smallest upright box holding both.

$$\text{IoU} = \frac{I}{U}, \quad \quad \text{GIoU} = \text{IoU} - \frac{E - U}{E}$$

If $U = 0$, IoU is 0. If $E = 0$, GIoU equals IoU.

**Write `overlap_tables(a, b)`.** `a` is `(n, 4)`, `b` `(m, 4)` float arrays. Return two `(n, m)` arrays, IoU then GIoU; row `i`, column `j` is box `i` of `a` with box `j` of `b`. A box may have area 0. Do not change the inputs.
