## Problem

**Count the sizes k up to K for which p^e divides C(n, k).**

```text
Input       Output
1           4
12 12 5 1
```

`C(12, k)` is a multiple of 5 exactly when subtracting `k` from 12 in base 5 needs a borrow. 12 is `22` in base 5, so the last digit of `k` must be 3 or 4: `k = 3, 4, 8, 9`.

## Understand The Problem

- `C(n, k)` can be astronomically large, so it is never computed.
- The number of times `p` divides it equals the number of borrows in the base `p` subtraction `n − k` (Kummer).
- `k` runs from 0 to `K`, both included.

> **Note:** With p up to 10^9 one digit has a billion choices, so choices are counted in blocks.

## Coming Up With The Solution

### Example 1: base 2 with two borrows

Take `n = 4` (binary `100`), `p = 2`, `e = 2`. For `k = 1` the lowest digit borrows, and the borrow travels on to the next digit: 2 borrows, and `C(4, 1) = 4`. For `k = 2` there is 1 borrow. So the neat sizes are 1 and 3.

**Why this example?** It shows that a borrow can cause the next borrow, even when that digit of k is 0.

### Brute force

Legendre's formula for each k costs K·log n, which is impossible for K near 10^18.

### Optimal

Read the digits of `n` from low to high, choosing the digit `d` of `k`. There is a borrow out exactly when `d + borrow > a`, where `a` is the digit of `n`. So the digits split into two blocks, `0..a−borrow` and the rest. Each block splits again into digits below, equal to and above the digit of `K`. Below makes `k` smaller so far, above makes it larger, equal keeps the old result, because higher digits matter more. Track borrows up to `e`. At the end keep the states with `k ≤ K` and `e` borrows. If `e` is at least the number of digits of `n`, the answer is 0. Counts in between may pass 64 bits, but the answer does not, so unsigned arithmetic is safe.

## Writing The Solution

Read the input, call `countSizes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:survey-groups-pack-into-bundle-run]]

The time complexity is O(t · L^2), L is the number of base p digits of n and the extra space is O(L).

Common mistake: forgetting that a borrow passes to the next digit.

**Divisibility of C(n, k) by p^e is a question about borrows, and borrows are digit DP.**
