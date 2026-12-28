A small network answers $k$ yes/no questions about each of $n$ rows. The rows are $X$ with shape `(n, d)`, the true answers are $Y$ with shape `(n, k)`, made of 0 and 1. The hidden layer has $m$ units:

$$Z = X W_1 + b_1, \qquad H = \tanh(Z), \qquad S = H W_2 + b_2$$

$W_1$ has shape `(d, m)` and $W_2$ has shape `(m, k)`. A bias is added to **every row**. It comes in one of two shapes: one number per column (`(m,)` for $b_1$, `(k,)` for $b_2$), or a single number of shape `(1,)` that all columns share.

The loss is summed over the questions and averaged over the rows:

$$\text{loss} = \frac{1}{n} \sum_{i=1}^{n} \sum_{j=1}^{k} \left( \log(1 + \exp(S_{ij})) - Y_{ij} S_{ij} \right)$$

The logarithm is the natural one. The numbers in $S$ can be as large as several thousand, and the loss must still come out right.

**Write `net_slopes(X, Y, W1, b1, W2, b2)`.** Return five things: the loss, and its gradients by $W_1$, $b_1$, $W_2$ and $b_2$. A gradient has the same shape as the array it belongs to: entry by entry, it is the partial derivative of the loss by that number. Do not change the inputs.
