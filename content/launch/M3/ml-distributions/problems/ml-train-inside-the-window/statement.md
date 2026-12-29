For a train arriving uniformly between minutes `a` and `b`, return mean, variance, density and CDF.

The window is $a < b$, minutes relative to the timetable (negative means early).

- The **density** is $\frac{1}{b - a}$ inside the window, **both ends included**, and 0 outside.
- $F(x)$, the chance the train has come by $x$ (the area left of $x$ under a line whose whole area must be 1, and $x$ is a minute), is 0 up to $a$ and 1 from $b$ on.
- The mean is the middle of the window; the variance is $\frac{(b - a)^2}{12}$.

**Write `window_facts(a, b, x)`.** `a`, `b` are floats; `x` is a 1-D float array.

**Return four things: the mean, the variance, an array of the density at each `x`, and an array of $F$ at each `x`.** Do not change `x`.
