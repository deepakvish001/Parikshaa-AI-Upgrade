Two markers read `n` replies of a cab app's chat helper. For each reply they fill a sheet with `c` lines ("is the fare right", "is it polite", ...). A mark is a whole number from 0 to `top`; some boxes stay empty and hold `-1`. `marks` has shape `(2, n, c)`: marker, reply, line.

**The score of a reply.** For each line take the **joint mark**: the mean of the two marks, or the only one if one box is empty. If both are empty, the line is **blank** for this reply. Line $j$ has the weight $w_j$. Over the lines that are not blank,

$$\text{score} = \frac{\sum_j w_j \cdot \text{joint}_j}{\text{top} \cdot \sum_j w_j}$$

Some lines are must-pass (`must[j]` is 1). If on any must-pass line the joint mark is **below** `need`, or the line is blank, the score is 0. If all lines are blank, the score is 0 too.

**The agreement on a line.** Look only at the $m$ replies where **both** markers gave a mark on this line. Let $p$ be the share of them where the two marks are equal. Some of that comes by luck. With $f_v$ and $g_v$, the shares of these $m$ replies that the first and the second marker gave the mark $v$,

$$q = \sum_{v=0}^{\text{top}} f_v \cdot g_v \qquad \text{agreement} = \frac{p - q}{1 - q}$$

If $m = 0$, the agreement is 0. If $q = 1$ (both used one and the same mark all the time), it is 1.

**Write `mark_sheet(marks, weights, must, need, top)`.** Return the `n` scores and the `c` agreements. Do not change the inputs.
