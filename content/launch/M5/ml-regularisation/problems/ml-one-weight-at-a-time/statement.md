A sound engineer sets a mixer with many knobs. She never turns two together: she puts one knob at its best place while the others stay, then goes to the next. Do the same with the weights of a model that pays for the size of each weight:

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

Here $w$ holds the $d$ weights, one for each column of $X$, and $y$ holds the $n$ values to be explained, one for each row of $X$. The price $\lambda$ is `lam`, and $\|v\|^2$ is the sum of the squares of $v$. The columns of $X$ may overlap in any way, so moving one weight changes what is best for the others.

One **sweep** goes through the weights in the order $1, 2, \dots, d$. At each weight, put it at the value that makes $C(w)$ the smallest while all others stay as they are **now**, with the changes already made in this sweep. If a column of $X$ is all zeros, its weight becomes 0.

**Write `tune_weights(X, y, lam, start, sweeps)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, and `start` of shape `(d,)` holds the weights to begin with. Do exactly `sweeps` sweeps, without stopping early. Return the final weights, shape `(d,)`, and an array of shape `(sweeps,)` with the cost $C(w)$ after each sweep. Do not change the inputs.

There can be 200,000 single updates, each on 1,000 rows, so an update must be cheap: use arrays, not a Python loop over the rows.

The program around your function reads the cases and prints the results.
