A parcel company guesses the delivery time of a trip from `p` numbers about it. The guess is $w \cdot x$, with no constant term. For a penalty $\lambda > 0$ and a set of trips, the weights $w$ are the ones that make this smallest:

$$\sum_i (y_i - w \cdot x_i)^2 + \lambda \sum_j w_j^2$$

The first sum is a sum, not a mean. To judge a penalty fairly, **every trip takes a turn outside**: leave trip `i` out, find $w$ from the other $n - 1$ trips with the same $\lambda$, and guess trip `i` with it. Call that guess $g_i$. The **outside error** of $\lambda$ is

$$E(\lambda) = \frac{1}{n} \sum_{i=1}^{n} (y_i - g_i)^2$$

With `n = 1` nothing is left to learn from, so $w$ is all zeros.

**Write `outside_errors(X, y, lams)`.** `X` has shape `(n, p)`, `y` has shape `(n,)` and `lams` holds `m` penalties in any order. Return the best penalty and the array of the `m` outside errors in the order of `lams`. The best penalty is the **first in the list** whose error is within `0.000001` of the smallest error. `p` may be larger than `n`. Do not change the inputs.

There can be 1500 trips and 100 penalties. Learning the weights 150,000 times is too slow.

The program around your function reads the cases and prints the results.
