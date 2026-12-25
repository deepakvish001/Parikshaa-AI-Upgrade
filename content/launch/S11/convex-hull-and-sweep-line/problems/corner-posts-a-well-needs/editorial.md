## Problem

**For every well, count the corners whose removal would put it outside the fence.**

```text
Input   Output
6 5     0
6 6     1
2 6     2
0 3     -1
2 0     0
6 0
8 3
4 3
3 1
4 0
9 3
5 3
```

(4, 3) is deep inside, so no cut reaches it. (3, 1) is in the small triangle at (2, 0) only. (4, 0) is in two small triangles. (9, 3) is outside from the start.

## Understand The Problem

- Removing a corner cuts off one small triangle of three neighbouring posts.
- A well on the new straight fence is not lost.
- A well outside the estate gives `-1`.

> **Note:** So the answer is the number of small triangles that hold the well strictly on the cut side.

## Coming Up With The Solution

### Example 1: a square and one well

Take the square (0, 0), (10, 0), (10, 10), (0, 10) and the well (9, 2). Removing (10, 0) leaves the line y = x, and the well is below it, so it is lost. Removing (0, 0) leaves x + y = 10, and 11 is on the safe side. Removing (10, 10) also leaves x + y = 10, but now the safe side is below, so 11 is lost. Removing (0, 10) is safe. The answer is 2.

**Why this example?** It shows that two different corners can each lose the same well.

### Brute force

Test the well against the polygon after every removal. That is about n steps per removal, far too slow for 20000 corners and wells.

### Optimal

Corner `i` is lost only if the well is strictly right of the line from post `i-1` to post `i+1`. Draw diagonals from post 0. The small triangle of corner `i` (for `i` from 2 to `n-2`) lies inside the two fan triangles beside post `i`. So find the fan triangle `k` of the well by binary search, and test corners `k` and `k+1`, plus `n-1`, `0` and `1`, whose triangles contain post 0. Use a set so that no corner is counted twice.

## Writing The Solution

Read the input, call `criticalCorners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:corner-posts-a-well-needs-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: forgetting the three corners around post 0, or counting a repeated candidate twice.

**When a change is local, ask which few places can touch the point.**
