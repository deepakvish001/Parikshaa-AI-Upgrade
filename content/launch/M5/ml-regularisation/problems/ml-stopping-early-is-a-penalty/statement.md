A bakery trains a small model that guesses how many cakes will sell. The longer it trains, the more it copies the noise of old days, so the baker stops it early. Her friend says: "Do not stop early, use a penalty." In fact both do a similar thing, and you will work out the exchange rate.

**Training.** Start with all weights 0. One step moves $w$ against the slope of the error, with the step size $s$ = `step`:

$$w_{\text{new}} = w - \frac{s}{n} X^\top (Xw - y)$$

Here $n$ is the number of rows of $X$, one for each old day, and $y$ holds the cakes sold. There is no penalty here. The training stops after `steps` steps, and `steps` can be as large as 1,000,000,000.

**Directions.** A direction of the data is a vector $v$ of length 1 with $\frac{1}{n} X^\top X v = \mu v$. The number $\mu \ge 0$ is its **strength**. There are $d$ directions at right angles to each other, and every weight vector is a sum of parts along them. Only directions with a strength above `0.000000001` times the largest strength count. All others stand for a strength of 0: the training never moves along them.

**The exchange rate.** Ridge with price $\lambda$ finds the $w$ that makes this the smallest:

$$\frac{1}{2n} \|y - Xw\|^2 + \frac{\lambda}{2} \|w\|^2$$

For each direction that counts, find the price $\lambda \ge 0$ with which ridge gives the **same part along this direction** as the stopped training. Each direction needs its own price. It is given by the strength, the step size and the number of steps alone, whatever `y` is.

**Write `stop_early(X, y, step, steps)`.** `X` has shape `(n, d)` and `y` has shape `(n,)`. Return the weights after exactly `steps` steps, shape `(d,)`, and the array of prices of the directions that count, from the **strongest** direction to the weakest. A direction whose strength appears twice is listed twice. Do not change the inputs.

The program around your function reads the cases and prints the results.
