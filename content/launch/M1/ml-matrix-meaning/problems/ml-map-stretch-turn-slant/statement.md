Combine a list of 2D moves into one 2 by 2 matrix and apply it to the points.

All moves are around $(0, 0)$, done **one after the other**:

- `turn a`: turn by `a` degrees **anticlockwise** (negative turns clockwise);
- `stretch a b`: $x$ becomes $a \cdot x$, $y$ becomes $b \cdot y$;
- `slant k`: $x$ becomes $x + k \cdot y$, $y$ stays.

For a turn by angle $\theta$:

$$x' = x \cos\theta - y \sin\theta$$

$$y' = x \sin\theta + y \cos\theta$$

All moves together are **one** 2 by 2 matrix $M$: a point written as a column $p$ ends at $M p$.

**Write `one_table(moves, points)`.** `moves` is a list of tuples in the order done, like `("turn", 90.0)`, `("stretch", 2.0, 1.0)` or `("slant", 0.5)`; it may be empty. `points` is a float array of shape `(n, 2)`, one point $(x, y)$ per row.

**Return `M`, of shape `(2, 2)`, and the moved points, of shape `(n, 2)`.** With no moves `M` is the identity. Do not change the inputs. The surrounding program reads the cases and prints the results.
