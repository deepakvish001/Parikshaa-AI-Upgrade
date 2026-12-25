## Problem

**After every change of the arrival plan, find the longest wait at the one-per-minute check.**

```text
Input   Output
4       2
3 3     2
4 1     3
5 2     1
3 -2
```

Minutes 3, 4, 5 hold 3, 1 and 2 cadets. Each minute contributes its cadets minus 1: 2, 0, 1. The block of all three sums to 3, the longest wait.

## Understand The Problem

- The instructor never rests while somebody waits.
- Waiting cadets carry over to later minutes.
- Minutes can be up to a billion, so most of them are empty.

> **Note:** The last cadet of a minute waits the longest among that minute's cadets.

## Coming Up With The Solution

### Example 1: a queue with a pause

Take 4 cadets in minute 1 and 3 in minute 3. The values minute by minute are 3, −1, 2. The best block is all of them, 4. Indeed the last cadet of minute 3 is the seventh, checked in minute 7, so he waited 4.

**Why this example?** The second group alone would wait only 2. The leftover of the first group adds 2 more.

### Brute force

Run the queue after every change. With 50000 changes and billions of cadets this cannot finish.

### Optimal

The queue follows Q = max(0, Q + c − 1). Unrolling it, Q after minute s is the largest sum of (c − 1) over a stretch ending at s, or 0. The last cadet of minute s waits the queue before s plus c − 1, which is such a sum too. So the answer is the best block of the whole timeline. Keep a segment tree over the minutes that appear; a run of g empty minutes is one value −g placed before the next minute.

## Writing The Solution

Read the input, call `longestWaits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-wait-at-boot-check-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: packing the used minutes together and losing the free time between them.

**A queue with one server is a maximum subarray problem in disguise.**
