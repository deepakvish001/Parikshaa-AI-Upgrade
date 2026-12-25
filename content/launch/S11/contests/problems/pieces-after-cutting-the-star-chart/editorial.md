## Problem

**Count the pieces left after horizontal and vertical cuts.**

```text
Input         Output
5             2
1 3 9 3
2 6 10 6
4 1 4 8
7 2 7 9
12 11 14 11
```

In the first sample two horizontal and two vertical cuts make one closed rectangle, so there are 2 pieces.

## Understand The Problem

- A piece falls out only when cuts close a loop.
- Cuts that cross belong to one group.
- The outer piece is counted.

> **Note:** The distinct coordinates mean cuts only meet by crossing.

## Coming Up With The Solution

### Example 1: a single square

Four cuts, four crossings, one group: `4 − 4 + 1 + 1 = 2`.

**Why this example?** It checks the formula on the smallest loop.

### Brute force

Test every pair of cuts and merge groups. That is 450 million pairs.

### Optimal

The drawing has `2n + I` dots and `n + 2I` lines, where `I` is the number of crossings. With `C` groups, Euler's formula gives `I − n + C + 1` regions. Sweep over `x`. A segment tree over the heights of horizontal cuts holds which are active. A vertical cut visits its range of heights, adds the active count to `I` and joins the groups. When every active cut under a node is already in one group, the node stores it, and the visit stops there with one join. Updates break at most `log n` such nodes, so the total work stays near linear.

## Writing The Solution

Read the input, call `countPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pieces-after-cutting-the-star-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: using the formula for one connected drawing, or joining a node without checking that both halves hold the same group.

**Regions of a drawing need only crossings and components.**
