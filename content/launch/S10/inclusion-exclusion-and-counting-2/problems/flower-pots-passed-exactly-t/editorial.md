## Problem

**Count the walks that pass through exactly t pots.**

```text
Input     Output
2 2 2 1   3
1 0
1 1
```

Three walks pass (1, 0) and four pass (1, 1), so S(1) = 7. Two walks pass both, so S(2) = 2. Exactly one pot: 7 - 2 · 2 = 3.

## Understand The Problem

- A walk can only meet pots that lie north-east of each other.
- Pots on the gate and the bench count.
- There are at most 300 pots, but the garden is very large.

> **Note:** For t = 0 this is the usual inclusion-exclusion for avoiding all pots.

## Coming Up With The Solution

### Example 1: three pots in one line

Take a single row of 4 steps with pots at x = 1, 2 and 3, and t = 3. There is one walk. S(3) = 1, and no longer chain exists, so the answer is 1. For t = 2: S(2) = 3 and S(3) = 1, giving 3 - 3 · 1 = 0.

**Why this example?** A walk that passes three pots is counted three times in S(2).

### Brute force

Keep a count for each number of pots at every crossing. A garden of 10^5 by 10^5 has 10^10 crossings.

### Optimal

Sort the pots by x, then y. A chain is a list of pots that one walk can visit in order; the walks through it are the product of binomials of its pieces. Extend all chains by one pot to get S(j + 1) from S(j). A walk with e pots appears C(e, j) times in S(j). Binomial inversion turns these into exact counts: add (-1)^(j - t) · C(j, t) · S(j) for j from t to k.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flower-pots-passed-exactly-t-run]]

The time complexity is O(n + m + k^3) and the extra space is O(n + m + k^2).

Common mistake: printing S(t). It counts walks with more than t pots, several times each.

**Count chosen points first, then undo the choices with C(j, t).**
