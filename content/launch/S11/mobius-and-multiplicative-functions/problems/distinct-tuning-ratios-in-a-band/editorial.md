## Problem

**Count the different values p/q with q ≤ n inside a closed band.**

```text
Input       Output
1           3
5 1 3 1 2
```

With q up to 5, the values from 1/3 to 1/2 are 1/3, 2/5 and 1/2.

## Understand The Problem

- Equal values count once.
- Both ends of the band are allowed.
- All values are at most 1.

> **Note:** There are up to 50 ragas, so work per raga must be small.

## Coming Up With The Solution

### Example 1: removing repeats

Take n = 6 and the band 1/2 to 1. All pairs: for q = 1 to 6 there are 1, 2, 2, 3, 3, 4, in total 15. So F(6) = 15, F(3) = 5, F(2) = 3, F(1) = 1. The answer is 15 - 3 - 5 - 1 + 1 = 7, using mu(1), mu(2), mu(3), mu(5), mu(6).

**Why this example?** It shows the sign of g = 6 adding one pair back.

### Brute force

Try all p and q. That is about 5 · 10^11 gcds for one raga.

### Optimal

Let F(m) count all pairs with q ≤ m in the band: the sum of floor(cq/d) minus the sum of floor((aq-1)/b). A pair with gcd g is a pair counted in F(n/g) scaled by g, so the reduced count is the sum of mu(g) F(n/g). Equal values of n/g form a block, so multiply F by the sum of mu over the block. Each F is two floor sums, each as quick as the Euclidean algorithm.

## Writing The Solution

Read the input, call `countRatios`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:distinct-tuning-ratios-in-a-ba-run]]

The time complexity is O(n + t · √n · log) and the extra space is O(n).

Common mistake: Using floor(aq/b) for the bottom end, which drops the end value, or using mu of only one g for a whole block.

**Möbius removes the repeats, blocks save time, a floor sum counts the band.**
