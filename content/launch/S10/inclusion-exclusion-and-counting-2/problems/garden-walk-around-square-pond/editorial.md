## Problem

**Count east and north walks that never touch the pond.**

```text
Input     Output
3 3       2
1 1 2 2
```

There are C(6, 3) = 20 walks. Those entering from the west at y = 1 or 2, or from the south at x = 1 or 2, are 18, so 2 remain.

## Understand The Problem

- The pond is a rectangle of covered markers.
- A walk may touch many covered markers, but it has only one first one.
- A pond over the gate gives 0.

> **Note:** The garden has up to 4 · 10^10 markers, so no table will do.

## Coming Up With The Solution

### Example 1: a pond of a single marker

In a 2 by 2 garden with a pond at (1, 1), there are 6 walks. Entry from the west at (0, 1) gives 1 · 2 = 2, and from the south at (1, 0) gives 1 · 2 = 2. So 6 - 4 = 2 remain.

**Why this example?** It shows that one covered corner can be entered from two sides.

### Brute force

A table over all markers costs O(n · m).

### Optimal

The first covered marker of a bad walk lies on the west side (x = x1) entered from x1 - 1, or on the south side (y = y1) entered from y1 - 1. These two kinds never overlap, because the last step is east for one and north for the other. For each such marker multiply the walks from the gate to the marker before it by the walks from the marker to the temple, which may cross the pond freely. Subtract all of them from C(n + m, n). With factorials this is O(n + m).

## Writing The Solution

Read the input, call `countWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-walk-around-square-pond-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: subtracting the walks through every covered marker, which counts a walk many times.

**Count each bad walk at its first bad step.**
