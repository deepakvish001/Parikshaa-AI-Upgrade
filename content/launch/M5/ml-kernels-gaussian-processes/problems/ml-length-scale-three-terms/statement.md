Choose, from a list, the **length scale** $\ell$ of a Gaussian process under which the temperature readings (mean already removed) are the most likely.

For one length scale, the $n$ readings $y$ at hours $t$ are jointly normal with mean 0 and covariance matrix

$$C_{ij} = s \cdot \exp(-\frac{(t_i - t_j)^2}{2 \ell^2}) + v \cdot [i = j]$$

where $s$ is the variance of the temperature, $v$ that of the reading error, and $[i = j]$ is 1 on the diagonal and 0 elsewhere. The natural logarithm of the density of $y$ is a sum of three terms:

$$-\frac{1}{2} y^\top C^{-1} y \quad - \frac{1}{2} \log \det C \quad - \frac{n}{2} \log(2 \pi)$$

**Write `pick_length(t, y, s, v, lengths)`.** `t` and `y` are 1-D arrays of length `n`, `lengths` a 1-D array of `g` different length scales in any order. **Return the length scale with the largest total, and an array** of shape `(g, 3)` with the three terms, signs included, for each length scale in the given order.

Totals that differ by less than `0.000000001` are equal: take the **smallest** of those length scales. Do not change the inputs.
