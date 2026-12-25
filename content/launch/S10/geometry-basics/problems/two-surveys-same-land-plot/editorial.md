## Problem

**Decide whether two lists of posts describe the same polygon.**

```text
Input   Output
5       YES
0 0
2 0
4 0
4 3
0 3
4
4 3
4 0
0 0
0 3
```

The first list has a post at `(2, 0)` that is not a corner. The four corners left are the same as the second list, only in the other direction.

## Understand The Problem

- A list may start anywhere and go either way.
- Posts in the middle of a side are not corners.
- Position matters: a shifted copy is a different plot.

> **Note:** Area and perimeter being equal proves nothing, and neither does an equal set of corners.

## Coming Up With The Solution

### Example 1: one square, written twice

List A is (0,0), (2,0), (2,2), (0,2). List B is (2,2), (2,0), (1,0), (0,0), (0,2). In B, (1,0) has cross product zero, so it goes. B then runs clockwise, so we reverse it to (0,2), (0,0), (2,0), (2,2). Starting both at (0,0) gives the same order.

**Why this example?** It needs all three steps: removing a post, reversing and rotating.

### Brute force

After removing middle posts, try each corner of the second list as the start, in both directions, and compare. With 20000 corners this is hundreds of millions of comparisons.

### Optimal

A post lies inside a straight side exactly when the cross product of its two neighbours around it is zero. After removing those, a plot has one corner list up to start and direction. Fix the direction with the sign of the area, or the turn at the smallest corner, which is always convex. Fix the start at the smallest corner, which is unique. Now equal plots give equal lists.

## Writing The Solution

Read the input, call `sameLand`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-surveys-same-land-plot-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: comparing the sorted corners. The same five points can be joined into two different simple polygons.

**Bring both lists to one standard form, then compare.**
