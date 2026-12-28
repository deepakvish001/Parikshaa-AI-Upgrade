A tailor has an old notebook. For every kurta it holds one number $x$ about the customer and the cloth $y$ that was used. He wants one straight line that tells the cloth from $x$:

$$\hat y = \text{height} + \text{slope} \cdot x$$

No line goes through all the points. The **miss** of a point is $y - \hat y$. The best line is the one with the smallest sum of squared misses:

$$L(\text{slope}, \text{height}) = \sum_{i=1}^{n} (y_i - \text{height} - \text{slope} \cdot x_i)^2$$

Work it out on paper first: at the best line neither a small change of the slope nor one of the height can lower $L$. That gives two equations with two unknowns, and they have a short solution.

**Write `cloth_line(x, y)`.** `x` and `y` are 1-D float arrays of the same length `n`. Return `slope` and `height`. If **all the values of `x` are equal**, many lines are equally good; then return the flat one: slope `0` and the best height for it.

The numbers $x$ may be large and close together, like 100000.1, 100000.2 and 100000.4. Your formula must keep its digits there too.

The program around your function reads the cases and prints the results.
