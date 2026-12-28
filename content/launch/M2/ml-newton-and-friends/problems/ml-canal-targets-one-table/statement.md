A canal office has a table $X$: one row per day, one column per small gauge. For each of `k` places it wants a weight vector $w$ of length `d` that makes

$$f(w) = \tfrac{1}{2} \, w^\top M w - b^\top w, \qquad M = X^\top X + \lambda I$$

as small as possible. Every place has its own right side $b$, a column of the array `B`. There can be 20000 gauges, and a `d` by `d` table of floats would then need 3.2 GB. The judge gives 256 MB.

So the office works in **rounds**. After $j$ rounds a place may use only the vectors that can be written as

$$c_1 b + c_2 M b + c_3 M^2 b + \dots + c_j M^{j-1} b$$

with any numbers $c_1, \dots, c_j$. Let $w_j$ be the one with the smallest $f$ among them; there is exactly one. With no round at all, $w_0 = 0$.

A place **stops** at the first $j$ (0 counts too) with $\|b - M w_j\| \le \text{tol} \cdot \|b\|$, where $\|\cdot\|$ is the usual length. If that does not happen by `rounds`, it stops at $j = \text{rounds}$. Each place stops on its own: a place that has stopped keeps its $w_j$ while the others go on.

**Write `best_in_reach(X, lam, B, tol, rounds)`.** `X` is a float array of shape `(n, d)` and `B` of shape `(d, k)`. Return a float array of shape `(d, k)` whose columns are the $w_j$ at which the places stopped. A column of zeros in `B` gives a column of zeros. Do not change the inputs.
