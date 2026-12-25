## Problem

**Choose a point on the wall that makes the weighted sum of distances to all shelves as small as possible.**

```text
Input   Output
3       10.000000000
0 3 1
8 3 1
4 0 1
```

At p = 4 the distances are 5, 5 and 0, so the total is 10.

## Understand The Problem

- Shelf `i` is at `(x[i], y[i])`; the table is at `(p, 0)`.
- `w[i]` says how many times that distance is walked.
- Only the best total is printed, not the place.

> **Note:** The place may be a fraction, and the total is accepted with a small error.

## Coming Up With The Solution

### Example 1: one heavy shelf on the wall

Take a shelf at (0, 0) with w = 3 and a shelf at (4, 3) with w = 1. At p = 0 the total is 0 + 5 = 5. Moving to p = 1 costs 3 for the heavy shelf, and saves less than 1 on the other. So p = 0 is best and the total is 5.

**Why this example?** The weighted average is p = 1 here, which gives more than 7. It shows that averaging is wrong.

### Brute force

Try every place on a very fine grid. With 2·10^4 shelves and millions of places this is hopeless.

### Optimal

The distance from one shelf to (p, 0) is a curve that bends upwards, called convex. A sum of convex curves with positive weights is also convex. A convex curve falls, then maybe stays flat, then rises. So take two points at one third and two thirds of the range. If the left value is smaller, the minimum is not to the right of the right point, so cut that part; otherwise cut the left part. After 90 rounds the range is tiny.

## Writing The Solution

Read the input, call `bestTableCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:packing-table-beside-the-conve-run]]

The time complexity is O(n · 100) and the extra space is O(n).

Common mistake: using the average or the median of x. The average is for squared distances, and the median is for walking along the wall only.

**A sum of convex costs is convex, so ternary search finds its bottom.**
