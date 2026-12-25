## Problem

**Count valid rosters and the night duties summed over all of them.**

```text
Input   Output
7 1 1   121 154
4 0
```

A fixed rest day cuts the week in two equal halves, and each half has 11 rosters.

## Understand The Problem

- The streak counts day and night duties together.
- Only the last kind and the streak length matter for the next day.
- The total is over rosters, so one night duty is counted once in every roster that has it.

> **Note:** D is far too large for a day by day loop.

## Coming Up With The Solution

### Example 1: joining two blocks

With `A = 1`, one day gives 3 rosters with 1 night duty. Two days give RR, RD, RN, DR, NR, so 5 rosters. The night duties are in RN and NR, total 2. A block of two days is made from two blocks of one day in the same way the matrices are joined.

**Why this example?** It shows that the night total of a long block collects from both halves.

### Brute force

Write out all `3^D` rosters. Past 20 days this is already too slow.

### Optimal

Use at most 13 states: rest, or streak length with last kind. `P` counts paths of a block, `Q` counts night duties over those paths. A night in the joined block lies in the first half or the second, which gives `Q = P1 Q2 + Q1 P2`. Precompute blocks of `2^k` days and apply them to two row vectors. A fixed day is one step followed by erasing the wrong states.

## Writing The Solution

Read the input, call `nightTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-duty-totals-across-all-r-run]]

The time complexity is O(S^3 · 60 + m · 60 · S^2), S = 2A + 1 and the extra space is O(S^2 · 60).

Common mistake: Keeping only one of the two halves in `Q`.

**To sum something over all paths, carry the sum beside the count.**
