## Problem

**After every change, find the shortest run of poles inside a range whose boxes together hold all kinds of parts.**

```text
Input     Output
4 4 2     2
1 0 2 1   3
2 1 4     2
2 1 3
1 2 2
2 1 4
```

The boxes are 1, 0, 2, 1. Poles 3 and 4 give both parts, so the first answer is 2. Poles 1 to 3 need all three poles. Then pole 2 gets the value 2, and poles 1 and 2 together are enough.

## Understand The Problem

- `kit[i]` is a set of parts written as bits.
- The stretch must lie fully between `l` and `r`.
- The answer is a number of poles, or -1.

> **Note:** Poles with empty boxes still count in the length, because the stretch must be consecutive.

## Coming Up With The Solution

### Example 1: two halves of four poles

Take 3 kinds and the halves 1 4 and 2 1. From the right edge of the left half, one pole gives the set {2}, two poles give {0, 2}. From the left edge of the right half, one pole gives {1}. So the crossing stretch needs two poles on the left and one on the right: 3 poles.

**Why this example?** The best stretch uses a part of each half, so neither child knows it alone.

### Brute force

Try every start and walk right until the set is full. One question can cost about 4 · 10^8 steps with 20000 poles, and there are 20000 questions.

### Optimal

Walk from the edge of a block: the set of parts only grows, so it changes at most `b` times. A node stores those changes from both edges and its best length. To join two nodes, take each end of the left one. As the end gets longer, the shortest start of the right one that completes it never gets longer, so one pointer only moves back. The lists of the parent are the near child's list followed by the new parts from the far child. A question joins its covering nodes from left to right.

## Writing The Solution

Read the input, call `shortestKits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lineman-toolbox-shortest-full-run]]

The time complexity is O((n + q · log n) · b) and the extra space is O(n · b).

Common mistake: taking only the longest end of the left child. A shorter end with fewer parts may match a start that is much shorter.

**A running OR has only a few steps, so a node can remember all of them.**
