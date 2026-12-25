## Problem

**Pick one window per pass with no shared minute, and make the largest noise as small as possible.**

```text
Input         Output
4             7
2 1 5 10 1
2 10 2 2 6
2 20 3 30 4
2 30 7 20 8
```

In sample 1 passes 3 and 4 must split the times 20 and 30. One split has noise 3 and 7, the other 4 and 8. So the answer is 7.

## Understand The Problem

- A window covers `x` to `x+d-1`; windows that only touch are fine.
- Only the largest chosen noise counts.
- `-1` means even with all windows there is no choice.

> **Note:** There are 2^n choices, so the clashes must be turned into forced moves.

## Coming Up With The Solution

### Example 1: a small chain

Two passes, both with `d = 4`. Pass 1 may start at 1 (noise 1) or 10 (noise 9). Pass 2 may start at 2 or 3 (noise 2). Both starts of pass 2 clash with minute 1 to 4, so pass 1 must move to 10 and the answer is 9.

**Why this example?** A quiet window can force a bad choice elsewhere.

### Brute force

Try all `2^n` choices. It stops being possible beyond about 20 passes.

### Optimal

If a limit `T` works, every larger limit works too, so binary search on the noise values. For a fixed `T`, window on means pass picks it, and off means it picks the other one. A window louder than `T` is forced off. Two overlapping windows cannot both be on. Sort by start: the later windows that overlap one window are a range, so add an edge from it to a segment tree node that means all windows below are off. Add the reverse edges from a second tree that means some window below is on. Then strongly connected components decide the limit.

## Writing The Solution

Read the input, call `minNoise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-slots-per-pass-quietest-pl-run]]

The time complexity is O(n log^2 n) and the extra space is O(n log n).

Common mistake: drawing only the forward edges. 2-SAT needs every implication and its reverse.

**When 2-SAT has too many clauses, share them through extra nodes.**
