## Problem

**Give every morning the natural log of its density under a Gaussian with a known mean and covariance, for up to 150 readings.**

```text
Input       Output
1           -2.720517 -3.387183
2 2
10.0 20.0
2.0 1.0
1.0 2.0
11.0 21.0
11.0 19.0
```

Both mornings are equally far from the mean, but the readings usually move together. So (11, 21) is less odd than (11, 19).

## Understand The Problem

- `cov` holds variances and covariances, not standard deviations.
- The part with the determinant is the same for every morning.
- A score can be above 0: a density is not a chance.

> **Note:** Sums of logs replace products everywhere in ML, for the same reason as here.

## Coming Up With The Solution

### Example 1: two readings that are not linked

Variances 4 and 9, gap (2, 3). The factor has 2 and 3 on its diagonal, so z = (1, 1) and the sum of squares is 2. The log determinant is 2·(log 2 + log 3) = 3.583519. The score is -(3.675754 + 3.583519 + 2)/2 = -4.629637.

**Why this example?** Every part can be checked by hand, and z shows the gap in units of its spread.

### Brute force

Invert the matrix or work out determinants again for every morning: about $n d^3$ steps. The plain determinant of 150 readings also leaves the range of a float.

### Optimal

The log turns the formula into three terms: $d \log 2\pi$, the log determinant, and the term in the exponent, all times $-1/2$. Factor $\Sigma = L L^\top$ once. The log determinant is twice the sum of $\log L_{ii}$. The exponent is $\|z\|^2$ with $L z = x - \mu$, because $\Sigma^{-1} = L^{-\top} L^{-1}$. One solve handles all mornings.

## Writing The Solution

Read the input, call `log_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d^3 + n d^2) and the extra space is O(d^2 + n d).

Common mistake: Calling the determinant and then the log. With variances near 0.001 and 150 readings the determinant is 0 and the score becomes infinite.

**Take the log on paper, then never compute the thing you took it of.**
