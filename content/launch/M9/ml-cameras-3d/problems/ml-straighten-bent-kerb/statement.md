A traffic camera has a wide lens, and a straight kerb looks bent in its picture. Move the seen pixels back to where a perfect lens would put them.

`camera` holds `fx, fy, cx, cy`. A pixel $(u, v)$ and its lens coordinates $(x, y)$ belong together by $u = f_x x + c_x$ and $v = f_y y + c_y$.

`lens` holds `k1, k2, p1, p2, k3`, **in this order**. The lens moves the true point $(x, y)$ to the bent point $(x_b, y_b)$. With $r^2 = x^2 + y^2$:

$$g = 1 + k_1 r^2 + k_2 r^4 + k_3 r^6$$

$$d_x = 2 p_1 x y + p_2 (r^2 + 2x^2), \quad d_y = p_1 (r^2 + 2y^2) + 2 p_2 x y$$

$$x_b = g\,x + d_x, \quad y_b = g\,y + d_y$$

There is no formula for the way back, so repeat a guess. For each seen pixel, find $(x_b, y_b)$ and start with $(x, y) = (x_b, y_b)$. One **step** computes $g$, $d_x$ and $d_y$ from the old $(x, y)$ and then sets both new values at once:

$$x = \frac{x_b - d_x}{g}, \quad y = \frac{y_b - d_y}{g}$$

A pixel stops after the first step in which both $x$ and $y$ changed by **less than** `tol`; the values of that step are kept. It also stops after `most` steps. Each pixel stops on its own.

**Write `straighten_kerb(seen, camera, lens, tol, most)`.** `seen` has shape `(n, 2)`. Return three arrays: the straightened pixels, shape `(n, 2)`; the number of steps of each pixel, integers of shape `(n,)`; and the gap of each, shape `(n,)`. The **gap** is the distance in pixels between the seen pixel and the one you get by bending your answer again. Do not change the inputs. The program around your function reads the cases and prints the results.
