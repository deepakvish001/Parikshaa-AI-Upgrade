## Problem

**After each removed frame, report how many neighbouring pairs share a colour.**

```text
Input       Output
5 4         2 1 0 0
7 3 7 7 3
2 4 1 3
```

The reel starts as 7 3 7 7 3. Removing frame 2 joins two 7s and the count becomes 2. The next cuts remove 7s until only unlike frames remain.

## Understand The Problem

- Cut numbers refer to the original frames.
- Removing a frame makes its two neighbours touch.
- The end frames have only one neighbour.

> **Note:** Colour 0 is never used, so a sentinel of colour 0 at both ends never matches a real frame.

## Coming Up With The Solution

### Example 1: a cut that creates a match

Take colours 4 9 4 with one cut of frame 2. Before the cut no pair matches. The old pairs 4-9 and 9-4 go, and the new pair 4-4 arrives, so the answer is 1.

**Why this example?** The count can go up after a removal, so the new pair must not be missed.

### Brute force

Delete the frame from an array and scan the whole reel again. With 100000 frames and 100000 cuts that is about 10^10 steps.

### Optimal

Keep `left` and `right` arrays for every frame, with empty sentinels at both ends. Count the matching pairs once at the start. For a cut frame x with neighbours a and b, subtract the pair a-x and the pair x-b if they matched, add the pair a-b if it matches and both are real frames, then point a and b at each other.

## Writing The Solution

Read the input, call `matchingJoins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:film-reel-cut-and-join-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: finding neighbours as x-1 and x+1, which may already have been cut.

**A removal touches only its neighbours, so update the answer instead of recounting.**
