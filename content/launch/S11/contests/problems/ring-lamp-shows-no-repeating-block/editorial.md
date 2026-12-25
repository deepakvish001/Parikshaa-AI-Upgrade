## Problem

**Count the rotation classes of safe circular patterns of length n that have no shorter repeating block.**

```text
Input   Output
2       1
4       2
6
```

For 4 lamps there are 7 safe patterns. Three of them repeat a shorter block: all off, `1010` and `0101`. The other 4 are the rotations of `1000`, one show.

## Understand The Problem

- A pattern and its rotations are one show.
- A dull pattern is one that is a shorter block written several times.
- The answer is needed modulo 1000000007, and `n` is up to 10^9.

> **Note:** Because n is huge, we cannot walk over the lamps. Only the divisors of n matter.

## Coming Up With The Solution

### Example 1: nine lamps

For 9 lamps the safe circular patterns number L(9) = 76. Those that repeat a block of length 1 or 3 number L(3) = 4. That leaves 72, and each show has 9 rotations, so there are 8 shows.

**Why this example?** It has a repeating block of length 3, so the subtraction is needed.

### Brute force

List all 2^n patterns, keep the safe ones with n different rotations and group them. This works only up to about 20 lamps.

### Optimal

The safe circular patterns of length m number L(m), where L(1) = 1, L(2) = 3 and each next term is the sum of the two before. Each of them has one smallest block whose length d divides m. So L(m) is the sum of E(d) over the divisors d, where E(d) counts exact period d. Möbius inversion gives E(n) = Σ μ(k) L(n/k) over the squarefree divisors k. Find the primes of n by trial division, compute each L with fast doubling, and multiply by the inverse of n.

## Writing The Solution

Read the input, call `countShows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-lamp-shows-no-repeating-b-run]]

The time complexity is O(√n + d(n) · log n) per case and the extra space is O(d(n)).

Common mistake: dividing L(n) by n, which gives fractions when patterns repeat.

**Count with exact period first, then divide by the period.**
