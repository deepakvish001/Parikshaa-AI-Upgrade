## Problem

**For every second, find the shortest clip that contains it and whose string appears only once.**

```text
Input    Output
radara   3 2 1 2 2 3
```

In `radara`, the once-only clips that end at seconds 3, 4, 5 and 6 and are as short as possible are `d`, `da`, `ar` and `ara`. Second 1 stretches `d` to the left and gets `rad`, of length 3.

## Understand The Problem

- A telling clip stays telling when you make it longer.
- So for each end second only the shortest telling clip matters.
- Two overlapping places count as two places.

> **Note:** Not every second is the end of a telling clip.

## Coming Up With The Solution

### Example 1: one letter in the middle

Take `aabaa`. The shortest telling clip ending at second 3 is `b`. The one ending at second 4 is `ba`, and at second 5 it is `baa`. Second 1 stretches `b` to the left and gets `aab`, so its answer is 3. Second 3 has answer 1.

**Why this example?** Some seconds are covered by a clip, and others must stretch a clip that lies beside them.

### Brute force

Try all clips, about 5 billion for 100000 seconds, and search each one in the whole string. This is hopeless.

### Optimal

Build the suffix automaton. A string appears once only if its state is the state of a prefix and has no child in the link tree. All strings of that state end at one second `e`, and the shortest has length `len[link] + 1`. So we get at most `n` intervals. Every telling clip that contains `i` contains one of them, so the best clip is an interval extended to reach `i`. Intervals that cover `i`: paint them in order of length, and skip painted seconds with union-find. Intervals that start after `i`: keep the smallest end while moving from right to left. Intervals that end before `i`: keep the largest start while moving from left to right.

## Writing The Solution

Read the input, call `shortestClips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-clip-naming-each-seco-run]]

The time complexity is O(26 · n) and the extra space is O(26 · n).

Common mistake: using only the intervals that cover a second. A neighbour stretched to it can be shorter, and some seconds have no cover at all.

**When every longer string is also good, keep only the minimal ones and then extend them.**
