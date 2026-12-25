## Problem

**For each place X, find the greatest height there of a line that has no post below it.**

```text
Input   Output
4 2     2.500000000
0 4     2.000000000
2 1
6 3
4 8
1 4
```

The corners of the lower chain are (0, 4), (2, 1) and (6, 3). X = 1 lies on the first edge at height 2.5, and X = 4 on the second at height 2.

## Understand The Problem

- A drain is a line with all posts on it or above it.
- Each request chooses its own line, so requests are independent.
- `X` is between the leftmost and rightmost post, so the height is finite.

> **Note:** At an end of the range the answer is the lowest post with that x.

## Coming Up With The Solution

### Example 1: a high post that does not matter

Posts (0, 0), (5, 20), (10, 10), request X = 4. The line through (0, 0) and (10, 10) has height 4 at X = 4, and the post (5, 20) is far above it. The pair (0, 0) and (5, 20) would allow 16, but the smaller limit wins.

**Why this example?** It shows that many pairs give limits and only the lowest one counts.

### Brute force

For each request try every pair of posts around X. With 20000 posts and 20000 requests this is hopeless.

### Optimal

A line under two posts is under their segment, so every segment over X is a limit. The lowest limit is reached by the lower convex hull, and the line along that hull edge is itself allowed, so the hull height is the answer. Sort by x then y, keep only the first post of each x, and build the chain, popping while the turn is not strictly to the left. For a request, binary search the last corner with x at most X, and interpolate towards the next corner.

## Writing The Solution

Read the input, call `drainHeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:highest-drain-under-posts-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: keeping a higher post with the same x, or using only the posts nearest to X.

**The best line under a set of points is read off its lower hull.**
