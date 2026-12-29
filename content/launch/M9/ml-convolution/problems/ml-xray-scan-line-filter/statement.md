Filter a signal so that each output uses only the current and earlier readings, spaced `dilation` apart.

The filter has $K$ weights $w_0, w_1, \ldots, w_{K-1}$ and a dilation $d$. The last weight sits on the current reading, the one before it on the reading $d$ steps earlier, and so on. For readings $x_0, x_1, \ldots, x_{n-1}$:

$$y_i = \sum_{j=0}^{K-1} w_j \cdot x_{i - d (K - 1 - j)}$$

A reading with an index below 0, counts as 0. **Never use a later reading.**

**Write `line_filter(signal, weights, dilation)`.** `signal` and `weights` are 1-D float arrays, `dilation` a whole number of at least 1. Return a 1-D array of the $n$ values $y_0, \ldots, y_{n-1}$. The filter may reach back further than the whole signal. Do not change the inputs.
