## Problem

**Find the longest string of `s` that also stands in `t` when a spacer of `g` atoms may be put at one point of it.**

```text
Input    Output
dbcad    4
bxxcad
2
```

The string `bcad` occurs in `s`. In `t` the spacer `xx` stands between `b` and `cad`, so the rod has 1 + 3 = 4 atoms.

## Understand The Problem

- `X` and `Y` touch each other in `s`, but in `t` there are exactly `g` atoms between them.
- With an empty `X` or `Y` the rod is a common piece, but the spacer still needs `g` atoms beside it.
- The atoms of the spacer do not matter.

> **Note:** The spacer may cover all of `t`; then the answer is 0.

## Coming Up With The Solution

### Example 1: a short left part that wins

Take `s = abxbcd`, `t = abzcd` and `g = 1`. The left part `ab` before `z` is followed by `x` in `s`, so it gives only 2. The shorter left part `b` has a second place in `s`, and there `cd` follows. This gives `bcd` with 3 atoms.

**Why this example?** Taking the longest `X` first is wrong, so both parts must be judged together.

### Brute force

Test every point of `s` with every place of the spacer. That is 2.5 billion pairs, even when each needs only one step.

### Optimal

A pair of points gives common suffix plus common prefix. Sort the points by both. In the tree of common suffixes, all points below a node share at least its depth. Among them the best common prefix belongs to two neighbours in the second order that come from different strands. So keep these points in a linked list. On the way down the heavy path delete the light side, and test every deleted point with its neighbours at the current depth. A point is deleted `O(log N)` times.

## Writing The Solution

Read the input, call `longestRod`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rod-split-by-a-spacer-run]]

The time complexity is O(N log^2 N), N = |s| + |t| and the extra space is O(N log N).

Common mistake: testing neighbours without asking which strand they come from.

**For a sum over two trees, walk one tree and keep the other one as a sorted list.**
