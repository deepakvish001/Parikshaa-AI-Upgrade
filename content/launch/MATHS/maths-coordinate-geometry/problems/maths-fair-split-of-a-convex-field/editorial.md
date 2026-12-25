## Problem

**Choose the corner k that splits the field into the two most equal parts.**

```text
Input   Output
7       4 1
0 0
4 0
6 3
4 6
0 6
-2 3
-1 1
```

Twice the total area is 73. A bund to corner 4 gives 36 and 37, so the difference is 1.

## Understand The Problem

- The corners may go clockwise or the other way.
- We work with twice the area, so everything stays an integer.
- `k` runs from 3 to `n−1`, so both parts are real fields.

> **Note:** Values reach about 8·10^18: use 64-bit integers, BigInt in JavaScript. Never halve.

## Coming Up With The Solution

### Example 1: a pentagon

Take corners (0,0), (4,0), (4,2), (2,4), (0,2). The triangles from corner 1 have twice the areas 8, 12 and 4, total 24. For k = 3 the part is 8 and the difference is |24 − 16| = 8. For k = 4 the part is 20 and the difference is 16. So k = 3.

**Why this example?** The first part crosses the half between two bunds, so both sides of the half must be checked.

### Brute force

For each k run the shoelace formula on both parts. That is n² work, close to a billion terms.

### Optimal

In a convex polygon all triangles (1, i, i+1) lie inside, do not overlap and turn the same way. So the part `1..k` is exactly the union of the triangles with `i < k`, and twice its area is the running sum of their absolute cross products. Measured from corner 1, each cross product is at most twice the field's area, so nothing overflows. For each `k` the difference is `|T − 2P|`; keep the first smallest.

## Writing The Solution

Read the input, call `fairBund`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-fair-split-of-a-convex-f-run]]

The time complexity is O(n) and the extra space is O(1) extra.

Common mistake: stopping at the first k that passes half, although the one before it may be closer.

**Fan triangles turn one area question into a prefix sum.**
