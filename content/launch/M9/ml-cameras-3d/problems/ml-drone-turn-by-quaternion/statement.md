Apply a camera mount rotation and then a list of turns, given as **quaternions** $(w, x, y, z)$, to points.

First divide each quaternion by its length $\sqrt{w^2 + x^2 + y^2 + z^2}$. Then, with $v = (x, y, z)$, it turns a point $p$ into

$$p' = p + 2w\,(v \times p) + 2\,v \times (v \times p)$$

($\times$ is the cross product). $-w, -x, -y, -z$ make the same turn.

A point $p$ is first turned by the 3 × 3 rotation `mount` ($M p$, $p$ a column), then by the turn in row 0, then row 1, and so on. Every turn is about the fixed ground axes.

**Write `drone_after_turns(quats, mount, points)`.** `quats` is `(k, 4)`, each row `w, x, y, z`, **not** always of length 1; `k` may be 0. `mount` is `(3, 3)`, `points` `(n, 3)`. Return:

- the turned points, `(n, 3)`;
- the one length-1 quaternion `(w, x, y, z)` that does the mount and all turns together. Of the two that do, return the one whose **first number with size above** `0.000001` is positive.

Do not change the inputs.
