## Problem

**Choose heights with limited steps that stay as close to the seam as possible.**

```text
Input     Output
4 1 2     3
2 6 3 1
```

The climb from 2 towards 6 is limited to 1, so 3 units of error cannot be avoided.

## Understand The Problem

- `b_i` may be any integer, but each step is limited.
- Going up and going down have different limits.
- The whole seam is known, so the tip may move early.

> **Note:** The choice for a point depends on later points, so a greedy rule fails.

## Coming Up With The Solution

### Example 1: moving early

Seam 0 9 9 9 with limits 1 and 1. Following the seam gives heights 0 1 2 3 and error 21. Starting at 7 gives 7 8 9 9 and error 8.

**Why this example?** The first point gives up a little so that three points gain a lot.

### Brute force

A table over all heights has a billion columns.

### Optimal

Let `f(h)` be the best error with the last height `h`. It starts as `|h - a_1|`. One step replaces `f` by the minimum over heights from `h - U` to `h + D`. For a convex `f` this only slides the falling part left by `D` and the rising part right by `U`. Then add `|h - a_i|`, which keeps it convex. Store the break points left of the minimum in a max-heap and right of it in a min-heap, with one shift number per heap. If `a_i` lies outside the minimum range, the error grows by the distance, and one break point crosses to the other heap.

## Writing The Solution

Read the input, call `leastError`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:welding-arm-gentle-heights-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: shifting the two heaps the wrong way round: the left one goes down by `D`, the right one up by `U`.

**A convex cost under a bounded step is just two heaps that drift apart.**
