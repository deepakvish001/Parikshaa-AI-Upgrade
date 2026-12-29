Compute the loss and all gradients of a two-layer network with `tanh` and binary cross-entropy.

The rows are $X$, `(n, d)`, and the true answers $Y$, `(n, k)`, of 0 and 1.

$$Z = X W_1 + b_1, \qquad H = \tanh(Z), \qquad S = H W_2 + b_2$$

$W_1$ is `(d, m)`, $W_2$ `(m, k)`. A bias is added to **every row**. It is one number per column (`(m,)` for $b_1$, `(k,)` for $b_2$) or a single number of shape `(1,)` shared by all columns.

The loss is summed over outputs and averaged over rows:

$$\text{loss} = \frac{1}{n} \sum_{i=1}^{n} \sum_{j=1}^{k} \left( \log(1 + \exp(S_{ij})) - Y_{ij} S_{ij} \right)$$

Natural log. Entries of $S$ can be several thousand, and the loss must still be right.

**Write `net_slopes(X, Y, W1, b1, W2, b2)`.**

**Return five things: the loss and its gradients by $W_1$, $b_1$, $W_2$, $b_2$.** Each gradient has the shape of its array: entry by entry, the partial derivative by that number. Do not change the inputs.
