A drone writes each turn it makes as four numbers $(w, x, y, z)$, a **quaternion**. Its camera sits on the drone at a fixed slant, and that slant is given as a 3 × 3 rotation matrix `mount`.

First divide a quaternion by its length $\sqrt{w^2 + x^2 + y^2 + z^2}$. Then, with $v = (x, y, z)$, it turns a point $p$ into

$$p' = p + 2w\,(v \times p) + 2\,v \times (v \times p)$$

where $\times$ is the cross product. The four numbers $-w, -x, -y, -z$ make the same turn.

A point $p$ seen by the camera is first turned by the mount ($M p$, with $p$ as a column), then by the turn in row 0, then by row 1, and so on. Every turn is about the fixed axes of the ground.

**Write `drone_after_turns(quats, mount, points)`.** `quats` has shape `(k, 4)`, each row `w, x, y, z` and **not** always of length 1; `k` may be 0. `mount` has shape `(3, 3)` and `points` shape `(n, 3)`. Return two arrays:

- the turned points, shape `(n, 3)`;
- the one quaternion `(w, x, y, z)` of length 1 that does the mount and all turns together. Of the two that do it, return the one whose **first number with size above** `0.000001` is positive.

Do not change the inputs. The program around your function reads the cases and prints the results.
