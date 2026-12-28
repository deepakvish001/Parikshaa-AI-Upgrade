At a village fair the tea stalls and the toy stalls stand on a big field. Every stall is a point with whole coordinates. The fair wants one **straight lane**, endless in both directions, with all tea stalls on one side and all toy stalls on the other. No stall may stand inside the lane, but stalls may touch its edges. The lane should be **as wide as possible**.

A lane is told by its middle line

$$a \cdot x + b \cdot y = c \quad \text{with} \quad a^2 + b^2 = 1$$

where $(a, b)$ points **to the side of the tea stalls**. So every tea stall has $a x + b y - c \ge \frac{\text{width}}{2}$ and every toy stall has $a x + b y - c \le -\frac{\text{width}}{2}$.

**Write `widest_lane(tea, toy)`.** `tea` has shape `(m, 2)` and `toy` has shape `(k, 2)`, both integer arrays. Return five values: the width, `a`, `b`, `c`, and how many stalls **touch an edge** of the widest lane. Count exactly; stalls at the same point count one by one. If no lane with a width above 0 exists, return five zeros. Do not change the inputs.

When a lane exists, the widest one is the only one of its width, so the answer is never in doubt.
