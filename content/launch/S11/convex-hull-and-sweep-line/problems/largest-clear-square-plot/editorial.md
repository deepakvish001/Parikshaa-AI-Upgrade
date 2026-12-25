## Problem

**Find the largest whole side of a square inside the field with no post strictly inside.**

```text
Input    Output
12 8 3   6
4 3
9 6
6 1
```

The square from (6, 0) with side 6 has one post on its left edge and one on its top edge, so none is inside. Larger sides always catch a post.

## Understand The Problem

- A post on an edge or a corner is allowed.
- The square may start at any real point.
- The answer is at least 1, since a unit square at whole numbers holds no whole point inside.

> **Note:** If side `s` works, every smaller side works, so the answer can be binary searched.

## Coming Up With The Solution

### Example 1: posts in one row

A field 10 by 6 has posts at (3, 3) and (8, 3). For side 4, the strip from 3 to 7 holds no post, because posts on its sides do not count. So the whole height 6 is one gap, and side 4 fits. For side 5, a strip from 3 to 8 is also empty, so 5 fits.

**Why this example?** It shows that posts on the strip's two sides must be left out.

### Brute force

Try every side, every place and every post. A field of side a billion makes this impossible.

### Optimal

Binary search `s`. Slide any valid square left until it meets a post or the field edge, so the left edge `a` is 0 or some post x. The posts that can block are those with `a < x < a + s`. The square fits when the sorted heights of these posts, together with 0 and H, have a neighbour gap of at least `s`. As `a` grows, posts enter and leave the strip. Keep the heights sorted and update the number of large gaps on every change.

## Writing The Solution

Read the input, call `largestSquare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:largest-clear-square-plot-run]]

The time complexity is O(n log n · log(min(W, H))) and the extra space is O(n).

Common mistake: counting posts on the strip's sides, or removing every post of one height when only one leaves.

**Guess the side, then a sliding strip answers yes or no.**
