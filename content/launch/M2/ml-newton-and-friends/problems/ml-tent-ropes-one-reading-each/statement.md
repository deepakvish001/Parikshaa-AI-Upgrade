Run a quasi-Newton method on a quadratic that may bend downwards, using at most `steps + 1` calls of `slope`.

`slope(x)` returns an array of `d` numbers, $A x - b$, the gradient of $f(x) = \tfrac{1}{2} x^\top A x - b^\top x$, where $A$ is symmetric and unseen. $A$ may have directions that bend down.

Keep a `d` × `d` table $H$, first the identity. With $g = \text{slope}(x)$, one step:

1. If $\|g\| \le \text{tol}$, stop.
2. Direction $p = -H g$, bend $c = p^\top A p$.
3. If $c > 10^{-9} \, p^\top p$, go to the lowest point of $f$ on the line $x + \alpha p$; otherwise $\alpha = 1$.
4. With $s$ the change of $x$ and $y$ the change of slope: if $c$ passed in 3, replace $H$ by the only symmetric $H'$ with $H' y = s$ and $u^\top H' v = u^\top H v$ for all $u$, $v$ at right angles to $s$. Otherwise keep $H$.

**Write `tune_ropes(slope, x, probe, steps, tol)`.** `x`, `probe` are float arrays of shape `(d,)`; do at most `steps` steps.

**Return two arrays of shape `(d,)`:** the last $x$, and $H \cdot \text{probe}$ with the last $H$.

Do not change the inputs. One call too many ends the program.
