Find a low point of a quartic function with safeguarded Newton jumps.

$$f(x) = \frac{1}{2} x^\top A x - b \cdot x + \frac{1}{4} \sum_{j=1}^{d} c_j x_j^4$$

$A$ is symmetric and every $c_j$ is above 0, so the ground rises at last in every direction. With $g$ and $H$ the gradient and Hessian at $x$, repeat:

1. If $\|g\| \le$ `tol`, or `most` jumps have been made, stop.
2. Let $e$ be the smallest eigenvalue of $H$. If $e < \text{floor}$, add $\text{floor} - e$ to every diagonal entry, so the smallest becomes `floor`; this jump is **shifted**. Otherwise leave $H$.
3. Solve $H s = -g$.
4. Start $t = 1$. While $f(x + t s) > f(x) + \text{share} \cdot t \cdot (g \cdot s)$, halve $t$. Each time is one **halving**.
5. Move to $x + t s$: one jump.

**Write `find_floor(A, b, c, x0, floor, share, tol, most)`.** `A` `(d, d)`; `b`, `c`, `x0` `(d,)`; the rest numbers.

**Return four things:** the last $x$, `(d,)`, the number of jumps, the halvings in all jumps together, and the number of shifted jumps. Do not change the inputs.

A start where all slopes are 0 stops at once, even on a hilltop. The surrounding program reads the cases and prints the results.
