## Problem

**Find the expected number of random moves until all beads are in one jar, for jars that are hit with different probabilities.**

```text
Input   Output
2 3     6
1 1
1 2
```

Every move ends the work with probability 1/3 · 1/2 = 1/6, so 6 moves are expected.

## Understand The Problem

- Any jar may be the one that gets all beads.
- A move can leave everything as it is; it still counts.
- The answer is a fraction, printed modulo the prime.

> **Note:** One jar alone is a simple chain: from `a` beads it goes up with probability (n - a)/n · q and down with a/n · (1 - q), where q is its chance to be hit.

## Coming Up With The Solution

### Example 1: two jars of width 1 and 2, one bead in each

Jar 1 needs 3 and then 12 moves, so 15 from empty and 12 from now. Jar 2 needs 3/2 and 15/4, so 21/4 from empty and 15/4 from now. The sum of 1/15 and 4/21 is 9/35, so C = 35/9. The answer is 35/9 · (12/15 + 15/21 - 1) = 2.

**Why this example?** The jars have different times, so equal shares would give a wrong result.

### Brute force

A state for every spread of the beads gives far too many equations; even 10 beads in 10 jars have 92378 spreads.

### Optimal

Let D(a) be the mean time of one jar from a to a + 1 beads. Then D(a) = (n + a·(1 - q)·D(a-1)) / ((n - a)·q). Sums of D give H(a), the time from a beads to all n. While the arm works, each H falls by 1 a move on average, and so does a mix with shares adding up to 1. Choose the shares as C / H(0). At the end the winner has 0 and each other jar has C. So the expected number of moves is the start value minus (m - 1)·C.

## Writing The Solution

Read the input, call `expectedMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:restless-arm-one-full-jar-run]]

The time complexity is O(m · n) and the extra space is O(m + n).

Common mistake: using equal shares. Then the end value depends on the winner, whose probability you do not know.

**Choose the potential so that every possible end has the same value.**
