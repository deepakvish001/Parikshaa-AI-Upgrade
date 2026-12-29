For each column $b$ of `B`, find the best point in a Krylov subspace of a regularised least squares problem, stopping early.

$$f(w) = \tfrac{1}{2} \, w^\top M w - b^\top w, \qquad M = X^\top X + \lambda I$$

`X` has one row per day and `d` columns. With `d` up to 20000 a `d` × `d` float table needs 3.2 GB; the judge gives 256 MB.

After $j$ **rounds** a place may use only vectors

$$c_1 b + c_2 M b + c_3 M^2 b + \dots + c_j M^{j-1} b$$

with any numbers $c_i$. $w_j$ is the one with smallest $f$ (exactly one); $w_0 = 0$.

A place **stops** at the first $j$ (0 counts) with $\|b - M w_j\| \le \text{tol} \cdot \|b\|$, or at $j = \text{rounds}$. Each stops on its own and keeps its $w_j$ while others go on.

**Write `best_in_reach(X, lam, B, tol, rounds)`.** `X` `(n, d)`, `B` `(d, k)`, one column per place.

**Return a float array of shape `(d, k)`** whose columns are the $w_j$ where each stopped. A zero column of `B` gives zeros. Do not change the inputs.
