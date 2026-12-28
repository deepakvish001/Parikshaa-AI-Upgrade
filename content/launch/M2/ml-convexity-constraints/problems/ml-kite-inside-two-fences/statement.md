A program plans positions for kites, one position a row, with `d` coordinates. Many planned positions are not allowed. There are two separate rules, and we want to see what each rule does **on its own**.

- **The ground.** Coordinate $j$ must lie from $\text{lo}_j$ to $\text{hi}_j$, both included. This allowed region is called a **box**.
- **The string.** The kite may be at most $r$ away from the flyer's hand, which is at the point $c$. The distance is the usual straight one, $\|p - c\| = \sqrt{\sum_j (p_j - c_j)^2}$. This allowed region is called a **ball**; its edge and its inside both belong to it.

For each rule, move every planned position $p$ to the allowed point that is **nearest** to $p$ in the usual straight distance. There is always exactly one such point. A position that is allowed already does not move.

**Write `bring_inside(P, lo, hi, c, r)`.** `P` is a float array of shape `(n, d)`; `lo`, `hi` and `c` are float arrays of length `d`; `r` is a float, 0 or more. Return four arrays:

1. the nearest points in the box, shape `(n, d)`;
2. how far each row moved for it, shape `(n,)`;
3. the nearest points in the ball, shape `(n, d)`;
4. how far each row moved for it, shape `(n,)`.

Both rules start from the same `P`; do not apply one after the other. `P` can have more than 1000000 rows, so a Python loop over the rows is too slow. Do not change the inputs. The program around your function reads the cases and prints the results.
