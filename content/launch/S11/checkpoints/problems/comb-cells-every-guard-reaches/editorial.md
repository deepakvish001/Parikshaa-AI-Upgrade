## Problem

**Count the cells that are within `r[i]` steps of guard `i` for every `i`.**

```text
Input   Output
3       4
0 0 1
1 0 1
0 0 5
```

The first two guards share four cells, and the third one is large enough to keep them all.

## Understand The Problem

- The six moves change `x`, `y` or `x + y` by at most 1 each.
- The distance is the largest of `|dx|`, `|dy|` and `|dx + dy|`.
- The answer can be about 3 · 10^18, so it needs 64 bits.

> **Note:** A guard's cells form a big hexagon, and the common part of hexagons is again a six-sided shape or nothing.

## Coming Up With The Solution

### Example 1: a box with one corner cut

Say x is in [0, 2], y is in [0, 2] and x + y is at most 3. The box has 9 cells. Only (2, 2) has a sum above 3, so 8 cells stay.

**Why this example?** It shows why the range of x + y cuts corners off the plain box.

### Brute force

Check every cell near the first guard against all guards. With a reach of 10^9 there are about 10^18 cells.

### Optimal

Each guard gives three ranges: for `x`, for `y` and for `x + y`. Intersect each range over all guards in one pass. If any is empty, the answer is 0. To count pairs in the box with `x + y ≤ s`, count all pairs of non-negative offsets up to that sum, which is a triangle number. Subtract the ones that go past the width, subtract the ones that go past the height, and add back those counted twice. The answer is this count at the upper sum minus the count just below the lower sum.

## Writing The Solution

Read the input, call `cellsForAll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:comb-cells-every-guard-reaches-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: checking only the ranges of `x` and `y` for emptiness. The count then turns negative.

**A hexagon is a box in x and y with a range on x + y.**
