Find the slope and height of the line that best fits the points `(x, y)`.

The line is

$$\hat y = \text{height} + \text{slope} \cdot x$$

The **miss** of a point is $y - \hat y$. The best line has the smallest sum of squared misses:

$$L(\text{slope}, \text{height}) = \sum_{i=1}^{n} (y_i - \text{height} - \text{slope} \cdot x_i)^2$$

At the best line, no small change of slope or height can lower $L$. That gives two equations in two unknowns with a short solution; work it out on paper first.

**Write `cloth_line(x, y)`.** `x` and `y` are 1-D float arrays of the same length `n`.

**Return `slope` and `height`.** If **all values of `x` are equal**, many lines are equally good: return the flat one, slope `0` with its best height.

The `x` values may be large and close together, like 100000.1, 100000.2 and 100000.4; your formula must keep its digits there too. The surrounding program reads the cases and prints the results.
