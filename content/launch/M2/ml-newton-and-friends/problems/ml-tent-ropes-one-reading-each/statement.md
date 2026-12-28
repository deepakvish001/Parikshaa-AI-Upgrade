A wedding tent stands on `d` ropes. For a list `x` of rope settings, `slope(x)` reads all the gauges and returns an array of `d` numbers. The builder knows only this: there is a symmetric table $A$ and a vector $b$ with

$$\text{slope}(x) = A x - b$$

and this is the gradient of the strain $f(x) = \tfrac{1}{2} x^\top A x - b^\top x$. Nobody can see $A$ or $b$. $A$ may also have directions in which the strain bends down. **One reading takes an hour: with `steps` steps you may call `slope` at most `steps + 1` times in all.**

The builder keeps a `d` by `d` table $H$, at first the identity. With $g = \text{slope}(x)$, one step is:

1. If $\|g\| \le \text{tol}$, stop.
2. Take the direction $p = -H g$ and its bend $c = p^\top A p$.
3. If $c > 10^{-9} \, p^\top p$, go to the lowest point of $f$ on the line $x + \alpha p$. Otherwise there is no useful lowest point: take $\alpha = 1$.
4. Let $s$ be the change of $x$ and $y$ the change of the slope in this step. If $c$ passed the test in 3, replace $H$ by the only symmetric table $H'$ with these two properties: $H' y = s$, and $u^\top H' v = u^\top H v$ for all vectors $u$, $v$ that are at right angles to $s$. If $c$ did not pass, $H$ stays.

**Write `tune_ropes(slope, x, probe, steps, tol)`.** `x` and `probe` are float arrays of shape `(d,)`. Do at most `steps` steps. Return two arrays of shape `(d,)`: the last settings, and $H \cdot \text{probe}$ with the last $H$, which is the change the table advises for that wind. Do not change the inputs. One call too many ends the program.
