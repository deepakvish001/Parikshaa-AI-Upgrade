A survey drone looks for a low place on hilly ground. The height at the place $x$, a list of `d` numbers, is

$$f(x) = \frac{1}{2} x^\top A x - b \cdot x + \frac{1}{4} \sum_{j=1}^{d} c_j x_j^4$$

$A$ is a symmetric table and every $c_j$ is above 0, so the ground rises at last in every direction. In the middle it may bend downwards, and then the plain rule "jump to the lowest point of the fitted bowl" fails: there may be no bowl at all. Even with a bowl the jump may be far too long.

Let $g$ be the vector of slopes and $H$ the table of second derivatives of $f$ at the present $x$. Repeat these rules:

1. If the length $\|g\| \le$ `tol`, or if `most` jumps have been made, stop.
2. Let $e$ be the smallest eigenvalue of $H$. If $e < \text{floor}$, add the number $\text{floor} - e$ to every diagonal entry of $H$, so that the smallest eigenvalue becomes `floor`. This makes the jump a **shifted** one. Otherwise leave $H$ as it is.
3. Solve $H s = -g$ with this $H$.
4. Start with $t = 1$. While $f(x + t s) > f(x) + \text{share} \cdot t \cdot (g \cdot s)$, make $t$ half as large. Each time counts as one **halving**.
5. Move to $x + t s$. This is one jump.

**Write `find_floor(A, b, c, x0, floor, share, tol, most)`.** `A` has shape `(d, d)`; `b`, `c` and `x0` have shape `(d,)`; the rest are plain numbers. Return four things: the last $x$ with shape `(d,)`, the number of jumps, the number of halvings in all jumps together, and the number of shifted jumps. Do not change the inputs.

A start where all slopes are 0 stops at once, even on a hilltop. The program around your function reads the cases and prints the results.
