For every marked point, say where it lands in the camera picture, if at all.

A point is given in **homogeneous** form $(x, y, z, w)$:

- if $w \ne 0$, it is the place $(x/w, y/w, z/w)$ ($w$ may be negative);
- if $w = 0$, it is infinitely far in direction $(x, y, z)$.

The camera stands at `centre` ($C$); the rows of rotation matrix `R` are its right, down and forward directions. A place $P$ has camera coordinates $R(P - C)$, a direction $d$ has $R d$; call them $(X, Y, Z)$. With the 3 × 3 matrix `K`:

$$u = \frac{K_{00} X + K_{01} Y + K_{02} Z}{Z}, \quad v = \frac{K_{11} Y + K_{12} Z}{Z}$$

Status of each point:

- `0`, **not in front**: a place with $Z \le$ `near`, or a direction with $Z \le 0$. Its pixel is reported as `0, 0`;
- `2`, **seen**: in front, with $0 \le u <$ `width` and $0 \le v <$ `height`;
- `1`, **outside the picture**: in front but not seen. Its pixel is still reported.

**Write `lot_to_pixels(K, R, centre, points, width, height, near)`.** `points` is `(n, 4)`. Return an integer array `(n,)` of statuses and a float array `(n, 2)` of pixels `u, v`. Do not change the inputs.
