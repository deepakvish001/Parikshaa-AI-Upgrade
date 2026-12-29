For each point, find the nearest point inside a box and, separately, inside a ball.

Each row of `P` is a planned kite position with `d` coordinates. Two rules, each applied **on its own**:

- **Box:** coordinate $j$ must lie from $\text{lo}_j$ to $\text{hi}_j$, both included.
- **Ball:** the point is at most $r$ from the centre $c$, with distance $\|p - c\| = \sqrt{\sum_j (p_j - c_j)^2}$; edge included.

For each rule move every point $p$ to the **nearest** allowed point. There is exactly one. An allowed point does not move.

**Write `bring_inside(P, lo, hi, c, r)`.** `P` is a float array of shape `(n, d)`; `lo`, `hi`, `c` are float arrays of length `d`; `r` is a float, 0 or more.

**Return four arrays:**

1. the nearest points in the box, shape `(n, d)`;
2. how far each row moved for it, shape `(n,)`;
3. the nearest points in the ball, shape `(n, d)`;
4. how far each row moved for it, shape `(n,)`.

Both rules start from the same `P`; do not apply one after the other. `P` can have more than 1000000 rows, so a Python loop over rows is too slow. Do not change the inputs. The surrounding program reads the cases and prints the results.
