Move pixels bent by a wide lens back to where a perfect lens would put them.

`camera` holds `fx, fy, cx, cy`: pixel $(u, v)$ and lens coordinates $(x, y)$ satisfy $u = f_x x + c_x$, $v = f_y y + c_y$.

`lens` holds `k1, k2, p1, p2, k3`, **in this order**. The lens moves true $(x, y)$ to bent $(x_b, y_b)$. With $r^2 = x^2 + y^2$:

$$g = 1 + k_1 r^2 + k_2 r^4 + k_3 r^6$$

$$d_x = 2 p_1 x y + p_2 (r^2 + 2x^2), \quad d_y = p_1 (r^2 + 2y^2) + 2 p_2 x y$$

$$x_b = g\,x + d_x, \quad y_b = g\,y + d_y$$

There is no formula back, so iterate. For each seen pixel find $(x_b, y_b)$ and start with $(x, y) = (x_b, y_b)$. One **step** computes $g$, $d_x$, $d_y$ from the old $(x, y)$, then sets both at once:

$$x = \frac{x_b - d_x}{g}, \quad y = \frac{y_b - d_y}{g}$$

A pixel stops after the first step in which both $x$ and $y$ changed by **less than** `tol` (keeping that step's values), or after `most` steps. Each pixel stops on its own.

**Write `straighten_kerb(seen, camera, lens, tol, most)`.** `seen` is `(n, 2)`. Return: the straightened pixels `(n, 2)`; each pixel's step count, integers `(n,)`; and each gap `(n,)`. The **gap** is the pixel distance between the seen pixel and the one you get by bending your answer again. Do not change the inputs.
