## Problem

**Find the smallest night cap that uploads all videos in order within `d` nights of at most `L` videos.**

```text
Input            Output
5 3 2            80
40 30 20 60 30
```

Cap 80 gives the nights 70, 80 and 30. At cap 79 the video of 60 cannot join the 20 before it, so a fourth night is needed.

## Understand The Problem

- Videos keep their order and are never cut.
- A night has two limits: total size and number of videos.
- A night may stay empty, so fewer than `d` nights is fine.

> **Note:** The cap can never be smaller than the largest video.

## Coming Up With The Solution

### Example 1: the file limit at work

Take `d = 2`, `L = 2` and sizes 8, 1, 1, 1. The size alone would allow cap 8: nights `8` and `1 1 1`. But a night takes only 2 videos, so the nights must be `8 1` and `1 1`, and the cap is 9.

**Why this example?** It is the case where ignoring `L` gives the wrong number.

### Brute force

For each number of nights, try every length of the last night and take the best. That is about `d · n · L` steps, far beyond the limit.

### Optimal

If the cap is fixed, filling each night as much as allowed uses the fewest nights, because leaving a video for later never helps. A larger cap never needs more nights, so the working caps form one range up to the total. Binary search it. First check `n ≤ d · L`, or no cap works.

## Writing The Solution

Read the input, call `smallestCap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:photo-backup-over-few-nights-run]]

The time complexity is O(n log S), S is the total size and the extra space is O(1).

Common mistake: adding the sizes in an `int`; the total can reach 10^14.

**When a bigger answer is always easier, search for the smallest that works.**
