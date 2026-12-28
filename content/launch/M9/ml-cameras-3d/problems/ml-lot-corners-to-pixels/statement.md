A camera on a pole looks at a parking lot. For every marked point of the lot you must say where it lands in the picture, if it lands there at all.

A point is given by four numbers $(x, y, z, w)$, its **homogeneous** form:

- if $w \ne 0$, it is the place $(x/w,\ y/w,\ z/w)$. Here $w$ may be negative;
- if $w = 0$, it is infinitely far away in the direction $(x, y, z)$, like the far end of a straight road.

The camera stands at `centre` ($C$), and the rows of the rotation matrix `R` are its right, down and forward directions. A place $P$ has the camera coordinates $R\,(P - C)$, and a direction $d$ has $R\,d$. Call the result $(X, Y, Z)$. The pixel comes from the 3 × 3 matrix `K`:

$$u = \frac{K_{00} X + K_{01} Y + K_{02} Z}{Z}, \quad v = \frac{K_{11} Y + K_{12} Z}{Z}$$

Each point gets a status:

- `0`, **not in front**: a place with $Z \le$ `near`, or a direction with $Z \le 0$. Its pixel is reported as `0, 0`;
- `2`, **seen**: in front, with $0 \le u <$ `width` and $0 \le v <$ `height`;
- `1`, **outside the picture**: in front, but not seen. Its pixel is still reported.

**Write `lot_to_pixels(K, R, centre, points, width, height, near)`.** `points` has shape `(n, 4)`. Return an integer array of shape `(n,)` with the statuses and a float array of shape `(n, 2)` with the pixels `u, v`. Do not change the inputs. The program around your function reads the cases and prints the results.
