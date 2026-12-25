## Problem

**Count the sub-crystals of thinness at most `n` that are not enlarged.**

```text
Input   Output
6       178
```

The counts for thinness 1 to 6 are 1, 7, 13, 35, 31 and 91. No enlarged one is that small, so the answer is 178.

## Understand The Problem

- A sub-crystal is closed under adding and subtracting, so three basis atoms describe it.
- The thinness is the volume of the box that these three atoms span.
- Enlarging by `k` multiplies the thinness by `k³`.

> **Note:** A basis is not unique, so you need one standard basis for each sub-crystal.

## Coming Up With The Solution

### Example 1: thinness 4

The steps `(a, b, c)` with product 4 give `b · c²`: (4,1,1) gives 1, (1,4,1) gives 4, (1,1,4) gives 16, (2,2,1) gives 2, (2,1,2) gives 4 and (1,2,2) gives 8. The sum is 35.

**Why this example?** It checks the formula against the sample's own number.

### Brute force

List every triangular basis. Their number grows like `n³`, far too many.

### Optimal

Take the basis in triangular form with steps `a`, `b`, `c`. The other three numbers can be reduced, which leaves `b · c²` choices. So `F(m)` is the sum of `b · c²` over `a · b · c ≤ m`. For fixed `c`, the rest is a prefix sum of divisor sums at `m / c`. Go over the blocks of equal `m / c`. Sieve the prefix sums up to about `n^(2/3)`, and find each larger one in square-root time. The answer is the sum of `μ(k) · F(n / k³)`, and every value needed is again some `n / j`.

## Writing The Solution

Read the input, call `countSubCrystals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sub-crystals-of-the-atom-grid-run]]

The time complexity is O(n^(2/3) · log n) and the extra space is O(n^(2/3)).

Common mistake: using `n / k` for the enlarged ones. In space the thinness grows with `k³`.

**Fix one standard basis, and counting lattices becomes a divisor sum.**
