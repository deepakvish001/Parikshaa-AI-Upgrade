For each column, return the mean, its standard error and the interval mean ± `z` times the error.

Each **column** is a clinic and each **row** one of its `n` patients. With values $x_1, \ldots, x_n$ and mean $\bar{x}$:

$$s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2}$$

The **error** $e$ of the average is the square root of $s^2$ **divided by $n$** (patients are independent).

**Write `error_bars(X, z)`.** `X` is a 2-D float array with `n` rows and `d` columns.

**Return a 2-D array with `d` rows and 4 columns:** $\bar{x}$, $e$, $\bar{x} - z e$, $\bar{x} + z e$.

With `n = 1`, write $e$ as `-1` and let both ends be the average. Do not change the input. The surrounding program reads the cases and prints the results.
