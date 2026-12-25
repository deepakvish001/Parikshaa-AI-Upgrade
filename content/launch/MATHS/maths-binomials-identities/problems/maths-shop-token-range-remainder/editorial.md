## Problem

**Sum a stretch of binomials modulo a small prime for a huge n.**

```text
Input    Output
3 2      2
10 0 4   1
7 2 5
```

In sample 1 the first sum is 386, leaving 2, and the second is 112, leaving 1.

## Understand The Problem

- `p` is prime, so Lucas theorem applies.
- `n` can be 10^18, so no loop over `k` is possible.
- A range is the difference of two sums that start at 0.

> **Note:** Lucas: write `n` and `k` in base `p`; then `C(n,k)` modulo `p` is the product of `C(n digit, k digit)`, which is 0 if a digit of `k` is larger.

## Coming Up With The Solution

### Example 1: base 3 with two digits

Take p = 3, n = 4 with digits (1,1), K = 2 with digits (0,2). Higher part k1 = 0 gives a full low block, 2^1 = 2. Later terms need k1 = 1, above K. So S(2) = C(4,0)+C(4,1)+C(4,2) = 11, which is 2 modulo 3; the walk also gives 2.

**Why this example?** One high digit split shows the full blocks and the partial block.

### Brute force

Build row n of Pascal's triangle and add the entries. For n = 10^18 there is not even memory for the row.

### Optimal

Split `k = p·k1 + b`. All `k1` below the higher part of K take every low digit, giving `(S(K1) − C(n1,K1))·2^a`. The block `k1 = K1` takes low digits up to `b`: `C(n1,K1)·Σ C(a,0..b)`. So each digit, read from the top, updates two numbers: the sum and the single term. Tables of size p² give both factors at once.

## Writing The Solution

Read the input, call `rangeChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-shop-token-range-remaind-run]]

The time complexity is O(p² + q · log n) and the extra space is O(p²).

Common mistake: applying Lucas to every `k` in turn, which is as slow as the plain sum.

**When one term factors over digits, its prefix sum walks over digits too.**
