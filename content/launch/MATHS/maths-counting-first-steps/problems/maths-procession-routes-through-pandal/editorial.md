## Problem

**Count the routes from the top-left to the bottom-right crossing that pass through the pandal.**

```text
Input     Output
2 3 1 1   6
```

From `(0, 0)` to `(1, 1)` there are 2 routes. From `(1, 1)` to `(2, 3)` there are 3 routes. Each first part joins each second part, so there are 6.

## Understand The Problem

- A move goes one block down or one block right.
- Every route must visit `(p, q)`.
- The answer is printed modulo `1000000007`.

> **Note:** Without the pandal, the ways to a crossing are the ways to the one above plus the ways to the one on its left. This is the sum rule.

## Coming Up With The Solution

### Example 1: a small grid

Take a grid with 2 blocks down and 2 right, with the pandal at `(2, 1)`. To the pandal there are 3 routes: DDR, DRD and RDD. From it there is only one step right. So the answer is 3 routes.

**Why this example?** The pandal is on the bottom edge, so it shows that routes which go along the top and then down the right side are lost.

### Brute force

Walk every route and check it. A 1000 by 1000 grid has a number of routes with about 600 digits, so this never ends.

### Optimal

The last step into a crossing comes from above or from the left, and these two groups of routes do not overlap. So `ways = above + left`. A route only moves down or right, so before the pandal it stays at rows `<= p` and columns `<= q`, and after it at rows `>= p` and columns `>= q`. Keep 0 everywhere else. Then every counted route must go through `(p, q)`. One row of the grid is enough memory.

## Writing The Solution

Read the input, call `routes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-procession-routes-throug-run]]

The time complexity is O(h · w) and the extra space is O(w).

Common mistake: taking the remainder only at the end, or counting all routes and forgetting the pandal.

**A forced point cuts the grid into two independent rectangles.**
