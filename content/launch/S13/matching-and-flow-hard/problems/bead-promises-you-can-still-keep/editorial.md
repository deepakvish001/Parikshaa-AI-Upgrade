## Problem

**After every request, find the largest promise that still leaves a plan for all live promises.**

```text
Input   Output
3 3 5   5
3 2 4   4
1 2     0
2 3     4
3 3
1 2 5
1 1 4
1 3 2
2 1
1 3 6
```

Event 1 takes 5 of the 6 beads on shelves 2 and 3. For event 2 the group of models 1 and 2 may use all 9 beads and already has 5, so 4 are left. Event 3 finds nothing free. After the cancel, shelf 3 alone limits model 3 to 4.

## Understand The Problem

- A promise is a number, not a set of beads, so old beads may move to other shelves.
- A cancel gives back what was promised, not what was asked for.
- The answer can be 0, and that promise can still be cancelled later.

> **Note:** Both ends of the windows only move right. That is why groups of neighbouring models are enough.

## Coming Up With The Solution

### Example 1: a tight group around the middle model

Take three shelves with 1 bead each and windows 1-2, 1-3 and 2-3. Models 1 and 3 hold 1 bead each. Now model 2 asks for 5. The group of model 2 alone has 3 beads and no promise. The group 1..3 has 3 beads and 2 promises, so only 1 is left. The answer is 1.

**Why this example?** The group that decides has the asked model in its middle, so checking only its own window gives 3, which is wrong.

### Brute force

Keep a plan and search for a free bead again and again. With requests of thousands of beads and 30000 events this never ends in time.

### Optimal

By Hall's condition a plan exists exactly when every group `a..b` has `pre[R[b]] - pre[L[a]-1]` beads or more than its promises. If the group has a gap in its shelves, its two parts are tighter, so nothing is lost. The new promise is the smallest spare over `a ≤ i ≤ b`. In a segment tree each block keeps its sum, the best `b` part and the best `a` part. Climb from leaf `i`: right siblings improve the `b` part, left siblings the `a` part.

## Writing The Solution

Read the input, call `promisedBeads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-promises-you-can-still-ke-run]]

The time complexity is O(m + (n + q) log n) and the extra space is O(m + n + q).

Common mistake: Looking only at groups that start or end at the asked model.

**When windows move one way, Hall's condition is a minimum over intervals, and a segment tree can keep it.**
