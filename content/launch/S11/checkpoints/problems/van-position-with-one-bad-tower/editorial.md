## Problem

**Count the grid points that lie within reach of at least n − 1 of the n towers.**

```text
Input     Output
3         5
10 5 2
12 5 2
30 30 1
```

The third tower is far from the first two. So only the choice "tower 3 lies" leaves points, and there are 5 of them.

## Understand The Problem

- One report allows a diamond shape around the tower.
- The false report, if there is one, can be any single tower.
- A point that satisfies all reports must be counted once, not once per tower.

> **Note:** In u = X+Y and v = X−Y the diamond becomes a square with sides parallel to the axes.

## Coming Up With The Solution

### Example 1: two towers on a line

Take towers (0,0) with r = 1 and (5,0) with r = 1, so n = 2 and one report is enough. Each diamond has 5 points and they do not meet. The answer is 10.

**Why this example?** It shows that the sets for different false towers are added together.

### Brute force

Test every point of the area against every tower. The area can hold about 10^17 points, so this is impossible.

### Optimal

A report means max(|u − u0|, |v − v0|) ≤ r, so it is a range for u and a range for v. A common region is the largest lower bound and the smallest upper bound on each side. Count points with u and v both even or both odd. Without tower i, a bound changes only if i gave it, so keep the two best on each side. The answer is the box of all, plus for every i what the box without i has more.

## Writing The Solution

Read the input, call `countSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:van-position-with-one-bad-towe-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting every pair (u, v) in the box. Half of them are not grid points.

**For Manhattan distance, turn the grid by 45 degrees and watch the parity.**
