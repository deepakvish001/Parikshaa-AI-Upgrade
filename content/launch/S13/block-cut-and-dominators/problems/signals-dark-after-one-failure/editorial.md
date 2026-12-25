## Problem

**For each signal, count the other signals that lose all power when it alone breaks.**

```text
Input   Output
6       5 0 0 1 0 0
0 0
1 1
1 1
2 3
4 4
3 5
```

Signal 1 feeds everything, so 5 others go dark. Signal 4 takes only signal 5 with it. The answers are `5 0 0 1 0 0`.

## Understand The Problem

- A stretch `l r` means cables from all the points between, not only from the two ends.
- One point with power is enough for a signal.
- The broken signal itself is not counted.

> **Note:** Every stretch lies before its signal, so the signals can be taken in order.

## Coming Up With The Solution

### Example 1: two ways to the last signal

Take the stretches `0 0`, `1 1`, `1 1` and `2 3`. Signals 2 and 3 have parent 1. Signal 4 can lose 2 or 3 and still have light, but not 1, so its parent is 1 too. The answers are 3, 0, 0, 0.

**Why this example?** The parent of signal 4 is not one of its feeders. It is the point where their ways first meet.

### Brute force

Break every signal and check all the later ones. With 70000 signals this is about 2 billion checks of a stretch, and a stretch can hold thousands of points.

### Optimal

Hang each signal below the lowest common ancestor of its stretch. Take the ancestors of the pairs `(j - 1, j)` inside the stretch. The shallowest one is the ancestor of the whole stretch. A sparse table that grows at its end gives it at once. Then signal x darkens its subtree.

## Writing The Solution

Read the input, call `darkSignals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signals-dark-after-one-failure-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: using only the ends `l` and `r`. A point in the middle can have its own way to the power room.

**The common ancestor of a range is a range minimum over neighbours.**
