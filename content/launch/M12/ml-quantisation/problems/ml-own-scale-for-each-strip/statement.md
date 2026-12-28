A weight matrix is stored in `b` bits with a ruler that has 0 in the middle. A set of numbers that shares one ruler has one scale, with $\mathrm{top} = 2^{b-1} - 1$:

$$\mathrm{scale} = \frac{\max |w|}{\mathrm{top}}$$

$$\mathrm{back} = \mathrm{scale} \cdot \text{round}(w / \mathrm{scale})$$

One very large weight makes the scale of its whole set wide, and the small weights beside it lose their detail. So we may use smaller sets. Compare three ways:

1. **whole**: all numbers of the matrix share one scale;
2. **row**: each row has its own scale;
3. **group**: each row is cut from the left into groups of `g` neighbours, and each group has its own scale. The last group of a row is shorter when `g` does not divide the number of columns. A group never crosses into the next row.

**Write `three_errors(W, b, g)`.** `W` is a 2-D float array with `r` rows and `c` columns. Return the three errors in this order. Each error is the mean of $(w - \mathrm{back})^2$ over **all** `r * c` numbers of the matrix.

A set in which every number is 0 is read back as zeros, so it adds no error. `round` sends an exact half to the even number, as `np.round` does. Do not change `W`.
