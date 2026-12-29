A bulb holder sits at every point `(x, y)` with integers `x` and `y`. Two straight wires run over the columns `x = 0` to `x = n`:

- wire 1 has height `(a·x + b) / c`
- wire 2 has height `(d·x + e) / f`

**For each of `T` plans, count the lit bulbs**: in every column, the holders **between the two wires, the wires themselves included**.

- The wires may cross, be parallel or lie on each other, and either may be on top.
- Heights may be negative, since `y = 0` is just a mark.

Write the function `countBulbs(n, a, b, c, d, e, f)` (in Python and C: `count_bulbs`) that returns the count for one plan.
