## Problem

**Decide whether the gap between two AUCs measured on the same transfers is large next to its own doubt.**

```text
Input         Output
1             0.750000 0.250000 0.500000 1.000000
4
42 20 31 10
31 10 20 42
1 1 0 0
```

The AUCs are 0.75 and 0.25. The paired differences spread only among the honest transfers, `v` is 0.25, so `se` is 0.5 and z is 1.

## Understand The Problem

- A place says how well one transfer is ranked against the other side.
- Equal scores across the two sides count one half.
- The covariance is there because both models saw the same transfers.

> **Note:** Two alike models make their mistakes on the same transfers. Those mistakes cancel in the difference, so even a small gap can be real.

## Coming Up With The Solution

### Example 1: three frauds

Three frauds have places 0.9, 0.5, 0.7 under A and 0.8, 0.4, 0.6 under B. Each place alone has variance 0.04. The differences are 0.1, 0.1, 0.1, with variance 0. The formula agrees: 0.04 + 0.04 - 2 · 0.04 = 0.

**Why this example?** Each model is uncertain on its own, yet A is ahead on every single fraud.

### Brute force

Compare each fraud with each honest transfer. With 25,000 of each that is 625 million pairs a model.

### Optimal

Sort the other side once. A search for the number of lower scores and one for lower or equal scores add up to twice the count with halves, so the places take $k \log k$ steps. Then use a fact about variances: the variance of a difference is the two variances minus twice the covariance. So `v` is the variance of place A minus place B among the frauds over $m$, plus the same among the honest ones over $n$.

## Writing The Solution

Read the input, call `compare_models`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) and the extra space is O(k).

Common mistake: Leaving out the covariance. The doubt comes out too large, and a real gain looks like luck.

**On the same rows, compare row by row first and take the spread after.**
