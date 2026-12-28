## Problem

**Fit a power law to each recipe's good runs and read it at one bigger size.**

```text
Input      Output
1          3.010299957e-01 8.000000000e+00 1.000000000e+00
2 3 1000   3.010299957e-01 8.000000000e+00 1.000000000e+00
1 10 100
8 4 2
8 0 2
```

The loss is halved for every 10 times in size, so the exponent is 0.30103 and the loss at 1000 is 1. Losing the middle run changes nothing, since all three were on the line.

## Understand The Problem

- The errors are measured between logarithms, so being 10 percent off costs the same at a large and at a small loss.
- A `0` is not a loss. It marks a run that gives no information.
- The exponent can be negative, when the loss grows with size.

> **Note:** The guess is only as good as the law. Far beyond the measured sizes a small error in the exponent becomes a large one.

## Coming Up With The Solution

### Example 1: four runs, one lost

Sizes 1, 2, 4, 8 with losses 8, 0, 4, 2. In base 2 the good runs are (0, 3), (2, 2) and (3, 1). The means are 5/3 and 2. The products of distances add up to -3 and the squares to 14/3, so the slope is -9/14. The exponent is about 0.643.

**Why this example?** The missing run moves the mean of $x$ from 1.5 to 5/3, which is where most programs slip.

### Brute force

Go through the recipes one at a time, collect the pairs of logs and solve the two line equations. That is about 100,000 pairs in all, fine but slow in a plain loop.

### Optimal

With logs the law is $\log y = \log a - b \log N$, a straight line. Make a table that holds 1 for a good run and 0 for a crash. Sums weighted by it give every row its own count, mean of $x$ and mean of $\log y$. Then the slope is one sum divided by another, for all rows at once. The factor is the exponential of the line's height at $x = 0$.

## Writing The Solution

Read the input, call `reach_the_big_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n) and the extra space is O(m · n).

Common mistake: Computing the mean of $x$ once for all recipes. A recipe that lost its large runs has a smaller mean.

**A power law is a straight line once both axes are logarithms.**
