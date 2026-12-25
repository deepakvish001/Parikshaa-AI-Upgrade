## Problem

**Find a line through the centre whose nearest knot is as far away as possible.**

```text
Input   Output
4       2.400000000
3 0
0 4
-3 0
0 -4
```

The knots are on the two axes. A tilted line can keep both at 2.4, which beats every other direction.

## Understand The Problem

- The cut is a whole line, so directions a half turn apart are the same cut.
- The distance of a knot is at right angles to the line.
- Knots far from the centre block only a small range of directions.

> **Note:** The middle of the widest angle is not enough: a near knot needs a wider angle than a far one.

## Coming Up With The Solution

### Example 1: two knots on one side and one on the other

Take knots (2, 0) and (−2, 0) and (0, 3). The first two lie on one line through the centre, so they forbid the same directions. A cut at angle t stays `2·sin t` from them and `3·cos t` from the third. They are equal when `tan t = 3/2`, giving about 1.66.

**Why this example?** It shows that opposite knots are the same for a line.

### Brute force

At the best direction the smallest distance cannot grow by turning, so one knot is at right angles or two knots are equally far. Try all such directions and measure every knot: cubic.

### Optimal

Ask: can the cut stay `d` away from all knots? A knot at distance `p` and angle `a` is closer than `d` when the direction of the line is within `asin(d/p)` of `a`, modulo π. So `d` works if these open ranges do not cover `[0, π)`. Sort their starts, carry over the ranges that pass π, and look for a gap. A bigger `d` only widens the ranges, so binary search `d` between 0 and the smallest `p`.

## Writing The Solution

Read the input, call `widestCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:centre-cut-away-from-knots-run]]

The time complexity is O(n log n · 45) and the extra space is O(n).

Common mistake: folding the angles over a full turn instead of a half turn, or forgetting the ranges that wrap around.

**Turn "far from every point" into "which directions does each point forbid".**
