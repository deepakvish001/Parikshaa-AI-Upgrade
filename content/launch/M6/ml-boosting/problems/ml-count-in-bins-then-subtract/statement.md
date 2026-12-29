Find the best cut of two child nodes, reading only the loans of the smaller one and getting the larger one by subtraction.

Features are **bin** numbers `0` to `B - 1`. The parent's table `table[f, b]` holds three sums over its loans with feature `f` in bin `b`: slopes $g$, bends $h$, and the number of loans. You also get the **smaller child's** loans: `bins` of shape `(m, d)`, and `g`, `h` of length `m`. All other loans of the parent are in the **larger child**.

A cut `(f, b)` sends a loan left when its feature `f` has a bin `<= b`, `b` from `0` to `B - 2`. With $G$, $H$ the child's sums, L and R the two sides, and $\lambda$ = `lam`:

$$\text{gain} = \frac{G_L^2}{H_L + \lambda} + \frac{G_R^2}{H_R + \lambda} - \frac{G^2}{H + \lambda}$$

**Write `two_best_cuts(table, bins, g, h, lam, low)`.** `table` has shape `(d, B, 3)`. **Return two tuples `(gain, f, b)`**, the smaller child first, then the larger.

- A cut is allowed only if both sides get at least `low` loans.
- Gains closer than `1e-9` to the largest are equal: take the smallest `f`, then the smallest `b`.
- If no allowed cut has gain above `1e-9`, return `(0, -1, -1)` for that child.

Do not change the inputs.
