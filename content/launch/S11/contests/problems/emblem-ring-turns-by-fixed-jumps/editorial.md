## Problem

**Count ring colourings that are different under turns by multiples of `s`, modulo 1000000007.**

```text
Input   Output
2       24
6 4 2   6
4 1 2
```

With 6 tiles and step 4 the reachable turns are 0, 2 and 4. They fix 64, 4 and 4 colourings, and the average is 24.

## Understand The Problem

- Only turns that are multiples of `gcd(n, s)` exist.
- A turn by `0` fixes everything; other turns force equal colours inside cycles.
- With `s` a multiple of `n`, every colouring is its own badge.

> **Note:** The average of fixed colourings equals the number of classes.

## Coming Up With The Solution

### Example 1: a ring of four tiles

Take 4 tiles, step 2, 2 colours. Turns are 0 and 2. They fix 16 and 4 colourings, so there are (16 + 4) / 2 = 10 badges.

**Why this example?** The step is not 1, so the answer is larger than the usual 6 of free rotation.

### Brute force

Make every colouring and follow the turns. Already at 40 tiles there are far too many colourings.

### Optimal

Let `g = gcd(n, s)` and `L = n/g`. Turn number `j` splits the ring into `g·gcd(j, L)` cycles, so it fixes `k^(g·gcd(j, L))` colourings. The number of `j` with `gcd(j, L) = d` is `φ(L/d)`. Sum over divisors and multiply by the inverse of `L`, which exists because `L` is below the modulus.

## Writing The Solution

Read the input, call `distinctBadges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:emblem-ring-turns-by-fixed-jum-run]]

The time complexity is O(t · (√n + d log n)), d is the number of divisors and the extra space is O(d).

Common mistake: taking all `n` rotations, or using `s` in place of `gcd(n, s)`.

**First find the group that the allowed move really makes, then apply Burnside.**
