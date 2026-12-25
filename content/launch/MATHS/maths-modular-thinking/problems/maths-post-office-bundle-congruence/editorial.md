## Problem

**Count the `x` in `lo..hi` with `a · x ≡ b (mod m)`, and give the smallest.**

```text
Input         Output
2             4 6
3 4 7 0 30    0 -1
4 3 6 1 100
```

In the first case `3x` leaves 4 by 7 for x = 6 and then every 7th number: 6, 13, 20, 27. In the second, `4x - 6y` is always even, so it can never be 3.

## Understand The Problem

- `b` is a remainder, so it is below `m`.
- The range has both ends.
- `a` can be 0; then every x works if `b` is 0 and none otherwise.

> **Note:** The inverse of `a` modulo `m` is a number `v` with `a · v ≡ 1 (mod m)`. It exists exactly when `gcd(a, m) = 1`.

## Coming Up With The Solution

### Example 1: a shared factor

Take `6x ≡ 4 (mod 10)`. The gcd of 6 and 10 is 2, and 2 divides 4. Divide all by 2: `3x ≡ 2 (mod 5)`. The inverse of 3 mod 5 is 2, so `x ≡ 4 (mod 5)`: 4, 9, 14 and so on.

**Why this example?** One block of 10 holds two solutions, 4 and 9.

### Brute force

Try each `x` in the range. The range can hold 10^12 numbers, and even one period can be 10^9 long.

### Optimal

`a x ≡ b (mod m)` means `a x - b = m y` for some `y`. So `b = a x - m y` is a multiple of `g = gcd(a, m)`; if `g` does not divide `b`, there is no solution. Otherwise divide by `g`. Now `a/g` and `m/g` share no factor, so the extended Euclid method finds `s` with `(a/g) s ≡ 1`. Then `x ≡ (b/g) s (mod m/g)`. The first such x from `lo` is `lo + ((x0 - lo) mod step)`, and the rest follow every `step`.

## Writing The Solution

Read the input, call `solveBundles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-post-office-bundle-congr-run]]

The time complexity is O(t log m) and the extra space is O(1).

Common mistake: stepping by `m` when `g > 1`, which loses most of the solutions.

**Divide by the gcd first; the answer repeats every m divided by that gcd.**
