A railway station is decorated for a festival. Picture the wall behind the platform as a grid: a bulb holder sits at every point `(x, y)` with integers `x` and `y`. Two straight wires are stretched over the columns `x = 0` to `x = n`:

- wire 1 has height `(a·x + b) / c`
- wire 2 has height `(d·x + e) / f`

The wires may cross, be parallel or lie on each other. In every column, a bulb is lit at each holder **between the two wires, the wires themselves included**. It does not matter which wire is on top.

**Count the lit bulbs** for each of the `T` decoration plans. Heights may be negative, since `y = 0` is just a mark on the wall.

Write the function `countBulbs(n, a, b, c, d, e, f)` (in Python and C: `count_bulbs`) that returns the count for one plan.
