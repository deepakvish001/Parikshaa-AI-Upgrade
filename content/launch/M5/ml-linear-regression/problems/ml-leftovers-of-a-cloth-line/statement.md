Measure what a given straight line leaves unexplained when it guesses the cloth a uniform needs from a child's height:

$$\text{guess}_i = \text{slope} \cdot x_i + \text{intercept}$$

Here $x_i$ is a child's height and $y_i$ the cloth really used. The **leftover** (residual) is

$$r_i = y_i - \text{guess}_i$$

A positive leftover means more cloth was used than guessed; a negative one means less.

**Write `leftovers(x, y, slope, intercept)`.** `x` and `y` are 1-D arrays of whole numbers of the same length. **Return three things**, in this order:

1. the sum of squared leftovers, $\sum r_i^2$;
2. the row of the **worst** guess: the one whose leftover is farthest from 0, on either side. Rows are counted from `0`. If several rows are equally far, take the **first**;
3. the leftover of that row, with its sign.

Do not change the line or the inputs.
