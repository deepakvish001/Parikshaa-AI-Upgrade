Return the mean and variance of the runs from one ball.

The values $x_i$ (runs, maybe negative) come with chances $p_i$ that add up to 1: a **distribution**.

$$m = \sum_i p_i \cdot x_i$$

$$v = \sum_i p_i \cdot (x_i - m)^2$$

**Write `runs_mean_and_variance(runs, chance)`.** Both are 1-D arrays of the same length: `runs` whole numbers, `chance` floats.

**Return the mean and the variance, in this order.** Do not change the inputs.

A table with only values 0 and 1 is a normal case, and so is one with a single value.
