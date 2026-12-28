## Problem

**For every day, fill the silent gauges with their mean given the known ones, and give the variance that is left.**

```text
Input       Output
1           12.000000 21.000000 0.000000 8.000000
2 2         10.000000 20.000000 4.000000 9.000000
10.0 20.0
4.0 2.0
2.0 9.0
12.0 ?
? ?
```

Gauge 1 reads 2 above its mean. The covariance 2 over its variance 4 says that half of this is expected at gauge 2 too, so 20 becomes 21, and the variance 9 falls by 1.

## Understand The Problem

- Each day has its own silent set, from empty to all gauges.
- The variance of a known gauge is 0.
- Other silent gauges are unknown too; they are not held fixed.

> **Note:** The variance does not depend on what the known gauges read, only on which of them read.

## Coming Up With The Solution

### Example 1: one day in a small valley

Means 0, variances 4 and 4, covariance 3. Gauge 1 reads 8. Its weight is 3/4, so gauge 2 is filled with 6 and its variance is 4 - 3·3/4 = 1.75. Had gauge 1 read 0, the fill would be 0 and the variance still 1.75.

**Why this example?** It separates the part that uses the reading from the part that does not.

### Brute force

Take in the known gauges one at a time and update the full covariance after each: about $d^3$ steps a day.

### Optimal

Put the day's gauges in two groups, known $o$ and silent $m$. The mix $x_m - K^\top x_o$ with $\Sigma_{oo} K = \Sigma_{om}$ has covariance 0 with $x_o$, and for a Gaussian this means that $x_o$ tells nothing about it. So its mean and its covariance $\Sigma_{mm} - \Sigma_{om}^\top K$ stay the same when $x_o$ is known. That gives both answers. Days with the same silent set share $K$, so solve once per set.

## Writing The Solution

Read the input, call `fill_silent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g d^3 + n d^2) and the extra space is O(n d + d^2).

Common mistake: Taking one over the diagonal of $\Sigma^{-1}$ as the variance. That holds all other gauges fixed, also the silent ones, and claims too much certainty.

**Pass on the surprise, not the value, and let linked witnesses share their weight.**
