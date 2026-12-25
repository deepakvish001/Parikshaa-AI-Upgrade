## Problem

**Find the expected square of the number of watched waterholes.**

```text
Input    Output
4 1      2
1 2 50
```

The single patrol makes W equal to 2 or 0, each half of the time, so the expected square is 2.

## Understand The Problem

- `W` is random, and you need the average of `W · W`.
- A patrol fails with chance `1 - p/100`.
- Both holes of a pair are unwatched when all patrols touching either fail.

> **Note:** With `Z` unwatched holes, `W = n - Z`, so only `E[Z]` and `E[Z · Z]` are needed.

## Coming Up With The Solution

### Example 1: two overlapping patrols

Let one patrol cover holes 1 and 2 and another cover 2 and 3, with chance to fail a and b. Hole 1 is unwatched with chance a. Holes 1 and 3 are both unwatched with chance a times b: the second patrol covers 3 but not 1.

**Why this example?** The shared hole shows that a patrol must be counted once even when it covers both.

### Brute force

Try all `2^m` sets of patrols. It is fine for 10 patrols and impossible for 50000.

### Optimal

`E[Z · Z]` is the sum of the single chances plus twice the sum over pairs `x < y`. The pair chance is the chance that `x` is unwatched, times the failing chance of every patrol that covers `y` and starts after `x`. Sweep `y`. Keep a tree with one value per earlier `x`. Put `x = y - 1` in with its own chance. A patrol that starts at `y` multiplies the prefix before `y`; when it ends, divide that same prefix, before its start, back. The root is the sum for this `y`.

## Writing The Solution

Read the input, call `expectedGrant`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:square-of-watched-waterholes-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: squaring `E[W]`, or multiplying the two single chances as if the holes were independent.

**A square is a sum over pairs, and for segments a pair is a prefix product.**
