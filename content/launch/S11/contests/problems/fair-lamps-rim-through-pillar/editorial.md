## Problem

**For every question, say whether the point lies in one of the discs that exist at that moment.**

```text
Input    Output
6        YES
+ 2 0    NO
+ 0 -3   YES
? 4 0
? 3 3
- 1
? 0 -6
```

With lamps at (2, 0) and (0, -3), the point (4, 0) gives 16 ≤ 16, so it is lit. The point (3, 3) gives 18 against 12 and -18, so it is dark. The point (0, -6) gives 36 ≤ 36, so it is lit.

## Understand The Problem

- The radius is not given: it is the distance from the centre to the pillar.
- A point on the rim is lit, so the pillar is lit whenever any lamp hangs.
- A lamp is present between its `+` event and its `-` event.

> **Note:** Expanding the squares removes the radius completely. What is left is linear in the centre.

## Coming Up With The Solution

### Example 1: one question against two lamps

Take centres (1, 2) and (3, -1) and the point (2, 4). The squared length of the point is 20. Twice the dot products are 20 and 4. The first lamp reaches 20, so the point is lit, exactly on its rim.

**Why this example?** The point sits on a rim, the case where a strict comparison goes wrong.

### Brute force

Keep the hanging lamps and test each one for every question. With 25000 lamps and 25000 dark points that is over 600 million tests.

### Optimal

A point P is lit by centre C exactly when `|P|² ≤ 2 (P · C)`. So we need the largest dot product of P with the hanging centres, which some vertex of their convex hull gives. Lamps come and go, so put each lamp on the segment tree nodes that cover its time. Sort all lamps once, so each node gets its points in order and builds its upper and lower hull in linear time. A question walks from its leaf to the root and binary searches one hull per node: the upper one if `py > 0`, the lower one if `py < 0`, and only the two ends if `py = 0`.

## Writing The Solution

Read the input, call `lampAnswers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-lamps-rim-through-pillar-run]]

The time complexity is O(n log² n) and the extra space is O(n log n).

Common mistake: using only the upper hull, or a strict comparison on the rim.

**Circles through one common point turn into straight line conditions.**
