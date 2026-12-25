## Problem

**Count rings of n beads with total weight w, where turned and flipped rings are the same.**

```text
Input   Output
4 1 2   2
1 1
```

Two heavy beads on a ring of four can only be neighbours or opposite, so the answer is 2.

## Understand The Problem

- `c_i` counts the kinds with i grams. Beads of equal weight but different kind are different.
- `n` can be close to 10^9, but `w` is at most 200000.
- `w = 0` is allowed: then all beads are empty ones.

> **Note:** For an even ring there are two sorts of flips.

## Coming Up With The Solution

### Example 1: three beads, kinds 1 and 1, w = 1

No turn except the full one keeps a row, because 3 does not divide 1. The full turn keeps 3 rows. Each of the 3 flips keeps 1 row: the single bead is the heavy one. The average is (3 + 3) / 6 = 1.

**Why this example?** All kinds of moves appear, and the one bracelet is easy to see.

### Brute force

Try all rows of beads. Even with two kinds that is 2^n rows, hopeless beyond about 20 beads.

### Optimal

Average the number of kept rows over the 2n moves. The phi(d) turns with groups of d equal beads keep [x^w] P(x^d)^(n/d) rows, so d must divide w. A flip of an odd ring keeps one single bead and (n-1)/2 pairs: P(x) · P(x²)^((n-1)/2). An even ring has n/2 flips without single beads and n/2 flips with two. All these are powers of the same short polynomial. From P · F' = e · P' · F you get each coefficient from the last m ones, for any size of e. The work is m · (w/1 + w/2 + ...) over the common divisors only.

## Writing The Solution

Read the input, call `countBracelets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bracelet-exact-silver-grams-run]]

The time complexity is O(√n + m · σ(w)), σ(w) is the sum of the divisors of w and the extra space is O(w).

Common mistake: using one formula for all flips of an even ring. Half of them pass through two beads, and these two beads are free.

**A symmetry turns into P(x^d), and a huge power turns into a short recurrence.**
