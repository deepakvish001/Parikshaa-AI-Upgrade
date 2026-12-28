Two programs look at the same parking photo and each draws boxes around the cars. To compare them we need two scores for every pair of boxes.

A box is `x1, y1, x2, y2`, with `x1 <= x2` and `y1 <= y2`. Its area is $(x_2 - x_1) \cdot (y_2 - y_1)$. For a pair of boxes let

- $I$ be the area that lies inside both boxes, 0 if they do not meet
- $U$ be the area covered by at least one of them: the two areas added, minus $I$
- $E$ be the area of the smallest upright box that holds both boxes

The first score is the overlap. The second also takes away the empty share of the box around both, so it still changes when the boxes do not meet:

$$\text{IoU} = \frac{I}{U}, \quad \quad \text{GIoU} = \text{IoU} - \frac{E - U}{E}$$

If $U = 0$, IoU is 0. If $E = 0$, GIoU is equal to IoU.

**Write `overlap_tables(a, b)`.** `a` is an `(n, 4)` float array and `b` an `(m, 4)` float array. Return two `(n, m)` arrays, IoU first and GIoU second. Row `i`, column `j` belongs to box `i` of `a` and box `j` of `b`. A box may have area 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
