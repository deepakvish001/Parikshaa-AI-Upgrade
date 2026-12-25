## Problem

**Find the variance of n remainders of an arithmetic sequence as an exact fraction.**

```text
Input       Output
1           1489 100
10 13 8 5
```

The ten teeth add to 59 and their squares to 497, which gives 1489 / 100 without any rounding.

## Understand The Problem

- The variance equals `(n * S2 - S1^2) / n^2`.
- `S1` and `S2` are the sums of the remainders and of their squares.
- The final numerator stays below `10^36`, so 128 bits hold it.

> **Note:** The remainders jump around, but their floor values have a simple geometry.

## Coming Up With The Solution

### Example 1: a short run

Take `n = 4`, `m = 5`, `a = 2`, `b = 0`. The teeth are 0, 2, 4, 1. So S1 = 7, S2 = 21 and the variance is (84 - 49) / 16 = 35/16. The floor values are 0, 0, 0, 1.

**Why this example?** It shows that only one floor value differs from zero, and that is all the sums need.

### Brute force

Visit every event and add the tooth and its square. With `n = 10^9` and 1000 runs this is 10^12 steps.

### Optimal

Write `x = a*i + b - m*v` with `v = floor((a*i+b)/m)`, so `S1` and `S2` need the sums of `v`, `i*v` and `v*v`. When `a` or `b` is at least the divisor, take whole parts out with the power-sum formulas. Otherwise count lattice points from the other axis: the problem turns into one with divisor `a` and length equal to the largest `v`. The pairs shrink like in the Euclidean algorithm. The big products in `S2` may wrap around in unsigned 128-bit, but the exact result fits, so it comes out right.

## Writing The Solution

Read the input, call `wearSpread`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exact-spread-of-chain-landings-run]]

The time complexity is O(log m) for each run and the extra space is O(log m).

Common mistake: taking the variance in floating point, where two numbers near `10^35` cancel.

**Sums of floor values of a line are found by a Euclid-like swap of the two axes.**
