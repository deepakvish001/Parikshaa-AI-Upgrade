## Problem

**Count the masts whose top is seen from the office.**

```text
Input     Output
5         4
1 1 3
2 2 2
3 3 12
-2 -2 7
0 5 3
```

In the first sample, (1,1), (2,2) and (3,3) are one direction with distances 1, 2, 3 and heights 3, 2, 12. The sight line needs more than 3 per unit. Only the middle mast fails.

## Understand The Problem

- Only masts on the same ray from the office matter to each other. Opposite sides are different rays.
- A top is hidden when a closer mast has height per distance at least as large.
- Whole numbers are enough; no square root and no angle is needed.

> **Note:** The distance along one ray grows with `g = gcd(|x|, |y|)`, so `g` can stand for the distance.

## Coming Up With The Solution

### Example 1: one street of masts

Masts at distances 1, 2, 5 on one ray with heights 4, 9, 20. The first is seen, ratio 4. The second has ratio 4.5, seen. The third has ratio 4, which is below 4.5, so it is hidden.

**Why this example?** The third mast is the tallest and still hidden, so height alone decides nothing.

### Brute force

For every mast, look at all others and test whether one of them is closer on the same ray and reaches the sight line. With 30000 masts that is 900 million checks.

### Optimal

Reduce each position by its gcd to get the ray. Sort by ray and then by g. Walk each ray from near to far and keep the best ratio `h/g`. A mast is seen exactly when its ratio is strictly larger. Compare by cross multiplying in 64 bits.

## Writing The Solution

Read the input, call `visibleTops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mast-tops-seen-from-window-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: merging opposite directions, or multiplying in 32 bits.

**Group by reduced direction, compare ratios by cross products.**
