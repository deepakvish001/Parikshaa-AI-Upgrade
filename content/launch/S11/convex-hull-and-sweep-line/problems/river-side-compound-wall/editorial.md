## Problem

**Find the least total length of three walls of a rectangle that holds all posts, with its open side through two posts.**

```text
Input   Output
5       16.000000000
0 0
10 0
10 3
0 3
5 1
```

The posts form a 10 by 3 rectangle with one post inside. Keeping a long side open costs 10 + 3 + 3 = 16.

## Understand The Problem

- The open side lies on the outer edge of the posts, since every post is in the rectangle.
- The three walls are one side of the same length as the open side and two sides of the height.
- If all posts are on a line, the answer is its length.

> **Note:** So the cost is `width + 2 * height`, measured along and across the open side.

## Coming Up With The Solution

### Example 1: a triangle with a blunt corner

Posts (0, 0), (10, 0), (15, 2). Open side along the bottom: the posts reach from 0 to 15 along it, width 15, and height 2, so 19. Along the other sides you get about 15.13 + 2 * 1.32 and 14.67 + 2 * 3.71. The answer is about 17.77.

**Why this example?** One post lies beyond the end of the bottom edge, so the width is larger than the edge.

### Brute force

Try every pair of posts as the open side and measure all posts. This is cubic and too slow for 20000.

### Optimal

The open side passes through two posts with all posts on one side, so it runs along a hull edge. For edge direction `e`, the width is the largest minus the smallest dot product with `e`, and the height is the largest cross product, all divided by the length of `e`. As the edge turns around the hull, the front, far and back corners only move forward. So three pointers give all edges in linear time after sorting.

## Writing The Solution

Read the input, call `shortestWall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:river-side-compound-wall-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: starting the width at the edge's first post, or assuming the smallest area gives the shortest wall.

**Calipers work for any cost built from extremes along and across an edge.**
