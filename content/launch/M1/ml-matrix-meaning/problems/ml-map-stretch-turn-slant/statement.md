A map maker has an old village map on the computer. To fit it on a new sheet he does a few moves, **one after the other**, always around the point $(0, 0)$. There are three kinds:

- `turn a`: turn by `a` degrees, **anticlockwise** (a negative `a` turns clockwise),
- `stretch a b`: $x$ becomes $a \cdot x$ and $y$ becomes $b \cdot y$,
- `slant k`: $x$ becomes $x + k \cdot y$ and $y$ stays.

Each move is a 2 by 2 matrix. For a turn by the angle $\theta$ the new point is

$$x' = x \cos\theta - y \sin\theta$$

$$y' = x \sin\theta + y \cos\theta$$

All the moves together are again **one** 2 by 2 matrix $M$: for every point written as a column $p$, the final place is $M p$.

**Write `one_table(moves, points)`.** `moves` is a list of tuples in the order they are done, like `("turn", 90.0)`, `("stretch", 2.0, 1.0)` or `("slant", 0.5)`; it may be empty. `points` is a float array of shape `(n, 2)`, one point $(x, y)$ in each row. Return `M`, of shape `(2, 2)`, and the moved points, of shape `(n, 2)`. With no moves `M` is the identity. Do not change the inputs.

The program around your function reads the cases and prints the results.
