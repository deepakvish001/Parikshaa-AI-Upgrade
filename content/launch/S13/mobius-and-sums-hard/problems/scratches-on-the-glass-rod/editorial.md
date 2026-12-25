## Problem

**Add the fineness of all pieces of the rod after `n` rounds, modulo `998244353`.**

```text
Input   Output
7       424
```

The left half has nine pieces with sum 212, and the right half mirrors it. Together they give 424.

## Understand The Problem

- The scratches are the reduced fractions between 0 and 1 with a denominator of at most `n`.
- The ends of the rod count as `0/1` and `1/1`.
- The answer is taken modulo a prime, and `n` can be larger than that prime.

> **Note:** Neighbouring fractions with denominators `b` and `d` are `1 / (b · d)` apart.

## Coming Up With The Solution

### Example 1: denominators for four rounds

For `n = 4` the denominators in order are 1, 4, 3, 2, 3, 4, 1. Each neighbouring pair is coprime with a sum above 4. Over all ordered coprime pairs up to 4, the products add up to 55. The pairs with a sum of at most 4 are (1, 1), (1, 2), (2, 1), (1, 3) and (3, 1), and their products add up to 11. So the answer is 55 - 11 = 44.

**Why this example?** It shows the subtraction on numbers you can list.

### Brute force

Walk over all scratches. There are about `0.3 · n²` pieces, hopeless for `n = 10^9`.

### Optimal

Two denominators are neighbours exactly when they are coprime and `b + d > n`. Take a common divisor `g` with sign `μ(g)`, and put `m = n / g`. Then the pairs give `g²` times `(1 + ... + m)²` minus `C(m + 2, 4)`. Go over the blocks of equal `m`. You need prefix sums of `μ(g) · g²`. Sieve them up to `n^(2/3)`. For larger values use this: convolved with the squares, this function is 1 at 1 and 0 elsewhere.

## Writing The Solution

Read the input, call `sumOfFineness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scratches-on-the-glass-rod-run]]

The time complexity is O(n^(2/3)) and the extra space is O(n^(2/3)).

Common mistake: multiplying the four factors of `C(m + 2, 4)` before reducing. That passes 64 bits.

**A sum over neighbouring fractions is a sum over coprime pairs with `b + d > n`.**
