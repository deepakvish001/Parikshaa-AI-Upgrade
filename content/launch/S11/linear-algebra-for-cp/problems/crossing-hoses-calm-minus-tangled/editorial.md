## Problem

**Find the number of calm plans minus the number of tangled plans, modulo a prime.**

```text
Input   Output
3       2
110
011
101
```

Only the plans with benches `1 2 3` and `2 3 1` are allowed. They have 0 and 2 crossings, so both count as +1 and the answer is 2.

## Understand The Problem

- A plan is a permutation that uses only cells holding `1`.
- A calm plan counts +1 and a tangled plan counts -1.
- The result is taken modulo 998244353, so -1 is printed as 998244352.

> **Note:** Counting all plans without signs is a very hard problem. The signs are what make this one easy.

## Coming Up With The Solution

### Example 1: two joiners, one missing cell

Take rows `11` and `01`. Joiner 2 must take bench 2, so joiner 1 takes bench 1. That plan has no crossing, and the answer is 1. The determinant of this triangle is 1 times 1, the same value.

**Why this example?** A triangle shaped grid has one plan only, and its determinant is just the diagonal.

### Brute force

Try all `n!` permutations and count crossings. For 200 joiners that number has hundreds of digits.

### Optimal

The number of crossing pairs of a permutation is its number of inversions, so the sign of the plan is the sign of the permutation. A product of cells is 1 for an allowed plan and 0 otherwise. So the signed sum is exactly the determinant. Use Gaussian elimination modulo the prime: pick a non-zero pivot, swap it up and flip the sign, then clear the column below. Multiply the pivots.

## Writing The Solution

Read the input, call `hoseBalance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crossing-hoses-calm-minus-tang-run]]

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: forgetting the sign after a row swap, or giving up when the diagonal cell is zero although a lower row could be used.

**A signed sum over all one-to-one assignments is a determinant.**
