## Problem

**Count the rings of `n` places and `k` letters, where turning and shifting all letters give the same message.**

```text
Input   Output
2       2
3 2     8
4 3
```

With `n = 3`, `k = 2`, the 8 rings form 2 families: the two constant rings, and the six others.

## Understand The Problem

- A move is a turn by `r` together with a shift by `c`. There are `n·k` moves.
- The number of families is the average number of rings that a move leaves unchanged.
- The answer is asked modulo a prime, and `n·k` is never a multiple of it, so we can divide.

> **Note:** A shift does not act freely on families, so dividing the plain count of turned rings by `k` is wrong.

## Coming Up With The Solution

### Example 1: four places, two letters

Take `n = 4`, `k = 2`. No turn: 16 rings with no shift. A half turn has cycles of length 2: two shifts work, 4 rings each. The two quarter turns have cycles of length 4: two shifts work, 2 rings each. The sum is 16 + 8 + 8 = 32, and 32 / 8 = 4.

**Why this example?** Here the shift by 1 leaves some rings unchanged after a turn, which a simple division would miss.

### Brute force

Make all `k^n` rings and mark whole families. It only works for tiny `n` and `k`.

### Optimal

A turn by `r` splits the places into `n/L` cycles of length `L`. Going once around a cycle, the letter changes by `L·c`, so `L·c` must be a multiple of `k`. That holds for `gcd(L, k)` shifts. Each keeps `k^(n/L)` rings, because one letter of each cycle is free. Exactly `φ(L)` turns have cycle length `L`. So sum `φ(L) · gcd(L, k) · k^(n/L)` over the divisors of `n`, and divide by `n·k`.

## Writing The Solution

Read the input, call `ringCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:paper-rings-with-shifted-lette-run]]

The time complexity is O(√n + d(n) · log n) a case, d(n) is the number of divisors and the extra space is O(d(n)).

Common mistake: using one value `gcd(n, k)` for every turn. Each turn has its own cycle length.

**With two kinds of moves, count unchanged objects for every pair of moves, not for each kind alone.**
