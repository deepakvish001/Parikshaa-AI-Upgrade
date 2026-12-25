## Problem

**For each grant x per kilometre, find the best total of a set of flyovers that keeps all rules.**

```text
Input         Output
4 2 6         0 0 1 4 14 21
4 -9 -10 -6
1 2 3 1
1 2
3 4
0 1 2 3 5 6
```

Build nothing up to grant 1, flyovers 1 and 2 at grants 2 and 3, and all four at 5 and 6.

## Understand The Problem

- A set gives the total `P + L · x`: its gains and its kilometres.
- A rule `u v` says that `v` comes along with `u`.
- The empty set is allowed, so no answer is negative.

> **Note:** A crossing need not be a whole number, but all grants are.

## Coming Up With The Solution

### Example 1: lines 0, -5 + 3x and -21 + 7x

The end lines 0 and -21 + 7x cross at 3. A cut at 3 finds -5 + 3 · 3 = 4 > 0, a new line. The left pair crosses at 5/3, so grants 1 and 2 are checked. The right pair crosses at 4. Nothing new appears.

**Why this example?** It shows both results of a check: a new line, or proof that the pair is enough.

### Brute force

One minimum cut per grant means 50000 flows, too slow.

### Optimal

For one x, a minimum cut finds the best allowed set. The best total over all sets is the highest of many lines. If x grows, every flyover becomes worth more, so the best set only grows. It can grow at most n times, so there are at most n + 1 pieces. Take the best lines at both ends. Run a cut at the whole grants just below and just after their crossing. A higher line splits the range into two; otherwise the two lines cover it. Then find each grant's piece by binary search.

## Writing The Solution

Read the input, call `bestTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flyover-plans-for-every-grant-run]]

The time complexity is O(n) flows and O(q log q) and the extra space is O(n + m + q).

Common mistake: adding one flyover at a time. Two flyovers may pay for a shared one only together.

**If every set is a line and the best sets are nested, a few cuts answer every parameter.**
