A weather station's temperatures have had their mean taken off, so they lie around 0. Does the temperature change within an hour or within a day? A **length scale** $\ell$ answers that, and we choose it from a short list by asking under which one these readings are the most likely.

For one length scale, the $n$ readings $y$ at the hours $t$ are jointly normal with mean 0 and the covariance matrix

$$C_{ij} = s \cdot \exp(-\frac{(t_i - t_j)^2}{2 \ell^2}) + v \cdot [i = j]$$

where $s$ is the variance of the temperature, $v$ the variance of the reading error, and $[i = j]$ is 1 on the diagonal and 0 elsewhere. The natural logarithm of the density of $y$ is a sum of three terms:

$$-\frac{1}{2} y^\top C^{-1} y \quad - \frac{1}{2} \log \det C \quad - \frac{n}{2} \log(2 \pi)$$

**Write `pick_length(t, y, s, v, lengths)`.** `t` and `y` are 1-D arrays of length `n`, `lengths` a 1-D array of `g` different length scales in any order. Return the length scale with the largest total, and an array of shape `(g, 3)` with the three terms, signs included, for each length scale in the given order. If totals differ by less than `0.000000001`, they are equal: take the **smallest** of those length scales. Do not change the inputs.

The program around your function reads the cases and prints the results.
