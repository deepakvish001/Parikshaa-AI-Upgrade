## Problem

**Find the fewest moves of one kind that turn ledger a into ledger b on a circle of stalls.**

```text
Input       Output
5           3
4 0 0 0 0
1 0 1 0 2
```

Two picks of stall 1 and one of stall 2 give exactly b, and no smaller set of picks does.

## Understand The Problem

- A move never changes the total.
- A move cannot be undone directly, only by picking every other stall once.
- Numbers may go below zero on the way.

> **Note:** Picking every stall once changes nothing at all. This is the freedom we use at the end.

## Coming Up With The Solution

### Example 1: a ring of four where the totals match but it fails

Take a = 2 0 0 0 and b = 0 2 0 0, so the changes are -2, 2, 0, 0. Their prefix sums are -2, 0, 0, 0 and add to -2. This does not divide by 4, so no first step can close the circle and the answer is -1. For b = 0 1 0 1 the prefixes are -2, -1, -1, 0, adding to -4, so the first step is 1.

**Why this example?** It shows that equal totals are needed but are not enough.

### Brute force

Search ledger by ledger, one move at a time. The number of ledgers grows so fast that only a few stalls work.

### Optimal

The order of moves is irrelevant, so let x[i] be the picks of stall i. The change at i is x[i-1] - 2x[i] + x[i+1]. So each step x[i+1]-x[i] equals the one before plus b[i]-a[i]. All steps are c plus a prefix sum. Going once round brings x back, so the steps add to 0: n times c plus the sum of prefixes is 0. If that has no whole c, print -1. All solutions differ by the same number at every stall, so make the smallest pick 0.

## Writing The Solution

Read the input, call `fewestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-ledger-give-neighbours-ki-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Stopping at equal totals and missing the divisibility by n.

**On a ring, what goes around must add up to zero.**
