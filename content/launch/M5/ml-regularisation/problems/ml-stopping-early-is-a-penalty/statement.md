Run gradient descent for `steps` steps, and find for each data direction the ridge price that would give the same result.

**Training.** Start with all weights 0. One step, with step size $s$ = `step`:

$$w_{\text{new}} = w - \frac{s}{n} X^\top (Xw - y)$$

Here $n$ is the number of rows of $X$. There is no penalty. `steps` can be as large as 1,000,000,000.

**Directions.** A direction of the data is a vector $v$ of length 1 with $\frac{1}{n} X^\top X v = \mu v$; $\mu \ge 0$ is its **strength**. There are $d$ directions at right angles, and every weight vector is a sum of parts along them. Only directions with strength above `0.000000001` times the largest strength count. All others have strength 0: training never moves along them.

**The exchange rate.** Ridge with price $\lambda$ finds the $w$ that makes this smallest:

$$\frac{1}{2n} \|y - Xw\|^2 + \frac{\lambda}{2} \|w\|^2$$

For each counting direction, find the price $\lambda \ge 0$ with which ridge gives the **same part along this direction** as the stopped training. It depends only on the strength, step size and number of steps, not on `y`.

**Write `stop_early(X, y, step, steps)`.** `X` has shape `(n, d)`, `y` shape `(n,)`. **Return the weights** after exactly `steps` steps, shape `(d,)`, **and the array of prices** of the counting directions, from the **strongest** to the weakest. A strength that appears twice is listed twice. Do not change the inputs.
