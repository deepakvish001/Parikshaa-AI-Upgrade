Align an evening 3D point scan onto a morning scan, ignoring points that do not match.

A **motion** is a 3 × 3 rotation $R$ and shift $t$; it takes evening point $p$, **as given**, to $R p + t$. Start with $R$ = identity, $t = 0$, and repeat:

1. **Pair.** Move every evening point with the present motion. Its partner is the nearest morning point (smaller index on a tie). Several points may share a partner.
2. **Trim.** Keep only the `keep` pairs with smallest distances (on a tie, smaller evening index).
3. **Check.** If the same evening points were kept with the same partners as the round before, stop. The first round never stops.
4. **Fit.** Replace the motion by the best one for the kept pairs $(p, q)$: the $R$, $t$ with smallest

$$\sum \|R\,p + t - q\|^2$$

$R$ must be a true rotation (determinant $1$, never $-1$). If this was fit number `rounds`, stop too.

**Write `snap_scans(evening, morning, keep, rounds)`.** `evening` is `(n, 3)`, `morning` `(m, 3)`. Return:

- `R` `(3, 3)` and `t` `(3,)` of the last fit;
- the number of fits made;
- the error: root of the mean of $\|R\,p + t - q\|^2$ over the pairs used in the last fit, with the motion that fit gave.

A scan may be completely flat. Do not change the inputs.
