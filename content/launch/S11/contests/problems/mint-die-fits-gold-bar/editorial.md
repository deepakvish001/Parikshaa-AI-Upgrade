## Problem

**List the positions where all readable differences between bar and die are one and the same number.**

```text
Input              Output
8 4                2
5 6 3 9 7 8 1 11   1 5
1 2 0 5
```

Positions 1 and 5 have equal differences, 4 and 6. Every other position has two different ones.

## Understand The Problem

- A `0` on either side removes that pair from the test.
- The depth `c` is free and changes with the position.
- With no readable pair the position fits.

> **Note:** You never need to know `c`. You only need to know whether one number explains all the differences.

## Coming Up With The Solution

### Example 1: a gap that must not split the depth

Take bar 3, 4, 9, 8, 9 and die 1, 2, 0, 4, 5. The differences are 2, 2, then 4, 4. The count is 4, the sum is 12 and the squares add to 40. Since 4 times 40 is 160 and 12 squared is 144, the die does not fit.

**Why this example?** Each side of the cut point looks fine alone, but the two depths differ.

### Brute force

Try every position and compare every die point. With a bar of 100000 points and a die of half that, this is billions of steps.

### Optimal

Let `d` be the difference at a readable pair and `k` their number. By the Cauchy-Schwarz inequality `k · Σd² ≥ (Σd)²`, with equality exactly when all `d` are equal. Write 1 for a readable point and 0 otherwise. Then `k`, `Σd` and `Σd²` are sums of products of one value of the bar and one of the die. Reverse the die and each sum is read from a polynomial product. Six products are enough, and every value stays below the modulus, so the test is exact.

## Writing The Solution

Read the input, call `fitPositions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mint-die-fits-gold-bar-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: using the number of readable die points as `k`, although scratched bar points lower it.

**Equal numbers are numbers with zero variance, and variance is made of sums that convolution can give.**
