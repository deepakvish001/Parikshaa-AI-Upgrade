Score replies from a two-marker sheet with empty boxes, and the markers' agreement per line (kappa).

Two markers fill a sheet for `n` replies with `c` lines. A mark is a whole number from 0 to `top`; empty is `-1`. `marks` has shape `(2, n, c)`: marker, reply, line.

**Score.** A line's **joint mark** is the mean of the two marks, or the only one. If both are empty the line is **blank** for this reply. Line $j$ has weight $w_j$. Over non-blank lines,

$$\text{score} = \frac{\sum_j w_j \cdot \text{joint}_j}{\text{top} \cdot \sum_j w_j}$$

If on any must-pass line (`must[j]` is 1) the joint mark is **below** `need`, or it is blank, the score is 0. All lines blank: 0 too.

**Agreement on a line.** Use only the $m$ replies where **both** gave a mark. $p$ is the share of them with equal marks. With $f_v$ and $g_v$ the shares of these $m$ replies given mark $v$ by the first and second marker,

$$q = \sum_{v=0}^{\text{top}} f_v \cdot g_v \qquad \text{agreement} = \frac{p - q}{1 - q}$$

If $m = 0$ it is 0. If $q = 1$ it is 1.

**Write `mark_sheet(marks, weights, must, need, top)`.** Return the `n` scores and the `c` agreements. Do not change the inputs.
