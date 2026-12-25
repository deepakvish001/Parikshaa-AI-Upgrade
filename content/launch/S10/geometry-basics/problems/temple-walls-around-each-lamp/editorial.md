## Problem

**For each place, count the nested convex walls that contain it, or answer -1 if it lies on one.**

```text
Input   Output
2       2 1 -1 0 -1
4
-2 -2
2 -2
2 2
-2 2
4
-5 -5
-5 5
5 5
5 -5
5
0 0
3 0
2 1
9 9
-5 0
```

The point `(0, 0)` is inside the small and the large square, so 2. `(3, 0)` is between them, so 1. `(2, 1)` and `(-5, 0)` lie on walls, and `(9, 9)` is outside both.

## Understand The Problem

- A place on a wall gives -1, even if other walls surround it.
- The walls come in any order.
- A wall may be listed clockwise.

> **Note:** Since walls are nested, a larger area means a wall further out.

## Coming Up With The Solution

### Example 1: three rings

Take squares of half side 1, 4 and 9 and the point `(2, 2)`. From the outside in: the square of 9 contains it, the square of 4 contains it, the square of 1 does not and the point is not on it. So the answer is 2.

**Why this example?** It shows that the search stops at the first wall that does not contain the point.

### Brute force

Test every side of every wall for every place. That is about 750 million side tests.

### Optimal

Reverse clockwise walls. Sort walls by area, largest first. For one wall, fan triangles from corner 0: if the point is right of side 0-1 or left of side 0-last, it is outside. Otherwise binary search the last corner i with the point on its left, then look at side i to i+1. A zero there, or on the two sides at corner 0, means on the wall. Across walls, binary search how many contain the point strictly. Then check whether the next wall passes through it.

## Writing The Solution

Read the input, call `wallsAround`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-walls-around-each-lamp-run]]

The time complexity is O((total + q · log m · log s)) and the extra space is O(total corners).

Common mistake: forgetting that the sides at corner 0 need their own check.

**Nesting turns a set of polygons into a sorted list that you can search.**
