## Problem

**Find the smallest waiting time `k` so that the study room light is switched on at most `m` times.**

```text
Input   Output
5 2     3
0 5
3 8
11 12
19 21
24 30
```

The room is busy from 0 to 8, then 11 to 12, then 19 to 21, then 24 to 30. The empty stretches are 3, 7 and 3 minutes. With 2 switch-ons allowed only one stretch may turn the light off.

## Understand The Problem

- A stretch of length exactly `k` keeps the light on.
- The first entry of the night is always one switch-on.
- Visits can overlap, lie inside each other, or come in any order.

> **Note:** Only the empty stretches matter. How long each student sits has no effect once the visits are joined.

## Coming Up With The Solution

### Example 1: one long visit over short ones

Take visits 0 to 50, 10 to 12, 60 to 61 and 64 to 65. Joined, they give blocks 0 to 50, 60 to 61 and 64 to 65, with empty stretches 10 and 3. For at most 2 switch-ons, one stretch may be longer than `k`, so `k = 3`.

**Why this example?** The short visit at 10 to 12 ends early, and measuring the next gap from it would invent a stretch of 48 minutes.

### Brute force

Binary search on `k` and, for each guess, count switch-ons by looking at every earlier visit for every visit. That is over a billion steps for one guess.

### Optimal

Sort the visits by start time. Keep the latest end seen so far; if the next start is later than it, the difference is an empty stretch. Every stretch longer than `k` costs one more switch-on, after the first. So at most `m - 1` stretches may be longer than `k`. Sort the stretches from large to small: `k` must reach the `m`-th one. If there are fewer than `m`, the answer is 0.

## Writing The Solution

Read the input, call `smallestWait`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:study-room-light-wait-timer-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: comparing the next start with the end of the previous visit and not with the latest end so far.

**Turn visits into gaps first; the question is then only about sorted gap lengths.**
