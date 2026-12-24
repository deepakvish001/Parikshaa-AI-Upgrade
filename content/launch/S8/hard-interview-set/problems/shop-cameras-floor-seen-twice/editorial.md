## Problem

**Find the area of floor that lies inside at least two camera rectangles.**

```text
Input     Output
2         4
0 0 4 4
2 1 6 3
```

Only the box from x 2 to 4 and y 1 to 3 is in both rectangles, so the area is 4.

## Understand The Problem

- A spot seen by many cameras still counts once.
- Edges have no area.
- The area can reach 10^18, so use 64 bits.

> **Note:** Adding the overlaps of all pairs counts some spots many times. Measure the covered length instead.

## Coming Up With The Solution

### Example 1: three cameras in a row

Take cameras covering x 0 to 4, 2 to 6 and 3 to 8, all with y 0 to 1. Between x 0 and 2 one camera sees, between 2 and 3 two, between 3 and 4 three, between 4 and 6 two, and then one. The doubly seen part is x 2 to 6, area 4.

**Why this example?** The middle part has three cameras but counts only once.

### Brute force

Cut the floor along every edge and count cameras over each box. That is about n^3 work.

### Optimal

Sort the left and right edges by x. Between two edges the picture along the line is fixed, so add the doubly covered length times the gap. For the length, use a segment tree over the sorted y values. A node knows how many cameras cover it fully. If that is 2 or more, its whole length counts. If it is 1, the twice length is whatever its children have covered at least once. If it is 0, add the children's twice lengths. Counts are never pushed down.

## Writing The Solution

Read the input, call `seenTwice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-cameras-floor-seen-twice-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using only the children's twice lengths when a node is covered once.

**For area questions, sweep one axis and keep lengths on the other.**
