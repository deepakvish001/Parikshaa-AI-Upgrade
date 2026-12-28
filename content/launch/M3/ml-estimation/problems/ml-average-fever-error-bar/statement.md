Some clinics measure fever. In one table each **column** is a clinic and each **row** is one of its `n` patients. The health office wants the average fever of every clinic together with an honest range around it, because an average of few patients can be off by chance.

For one column with values $x_1, \ldots, x_n$ and mean $\bar{x}$, first find the spread of single patients. It divides by $n - 1$:

$$s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2}$$

An average moves less from sample to sample than a single patient does. When the patients do not depend on each other, the variance of the average is the variance of one patient **divided by $n$**. The **error** $e$ of the average is the square root of that variance, with $s^2$ used as the variance of one patient. The range goes from $\bar{x} - z e$ to $\bar{x} + z e$, where the office gives the number $z$.

**Write `error_bars(X, z)`.** `X` is a 2-D float array with `n` rows and `d` columns. Return a 2-D array with one row a clinic (`d` rows) and 4 columns: $\bar{x}$, $e$, the low end and the high end of the range.

With a single patient (`n = 1`) nobody can tell the error. Then write $e$ as `-1`, and let both ends be the average itself. Do not change the input.

The program around your function reads the cases and prints the results.
