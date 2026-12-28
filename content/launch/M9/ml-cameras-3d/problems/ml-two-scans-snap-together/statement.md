A drone scans a parking lot twice, in the morning and in the evening. Each scan is a list of 3-D points. The evening scan is turned and shifted a little, nobody knows which point belongs to which, and some evening points are cars that were not there in the morning. Lay the evening scan on the morning scan.

A **motion** is a 3 × 3 rotation matrix $R$ and a shift $t$. It takes a point $p$ of the evening scan, **as it was given**, to $R\,p + t$. Start with $R$ the identity matrix and $t = 0$, and repeat this round:

1. **Pair.** Move every evening point with the present motion. Its partner is the nearest morning point (the smaller index on a tie). Several points may share a partner.
2. **Trim.** Keep only the `keep` pairs with the smallest distances (on a tie, the smaller evening index).
3. **Check.** If exactly the same evening points were kept with the same partners as in the round before, stop here. The first round never stops.
4. **Fit.** Replace the motion by the best one for the kept pairs $(p, q)$: the $R$ and $t$ with the smallest

$$\sum \|R\,p + t - q\|^2$$

Here $R$ must be a true rotation: its determinant is $1$, never $-1$, because a drone cannot turn a lot into its mirror image. If this was fit number `rounds`, stop too.

**Write `snap_scans(evening, morning, keep, rounds)`.** `evening` has shape `(n, 3)` and `morning` shape `(m, 3)`. Return four things:

- `R`, shape `(3, 3)`, and `t`, shape `(3,)`, of the last fit;
- the number of fits that were made;
- the error: the root of the mean of $\|R\,p + t - q\|^2$ over the pairs used in the last fit, with the motion that this fit gave.

A scan may be completely flat. Do not change the inputs.
