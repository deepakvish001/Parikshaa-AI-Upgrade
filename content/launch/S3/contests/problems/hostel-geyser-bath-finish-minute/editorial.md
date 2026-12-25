## Problem

**Find when a bath of d minutes without a break ends, if the geyser gives w hot minutes out of every w + r.**

```text
Input       Output
5           10
10 5 2 8    23
10 5 3 8    20
10 5 16 4   -1
4 3 0 5     12
6 2 9 3
```

In the first question the cycle is 15 and minute 2 leaves 8 hot minutes, just enough, so the bath ends at 10.

## Understand The Problem

- Hot periods begin at multiples of `w + r` and last `w` minutes.
- The bath must lie inside one hot period.
- If `d > w` the answer is `-1`.

> **Note:** A bath may end at the very minute the hot water stops.

## Coming Up With The Solution

### Example 1: ready in the middle of a hot period

Take w = 9, r = 6, t = 34, d = 5. The cycle is 15 and 34 leaves remainder 4, so 5 hot minutes remain. That is enough and she ends at 39. With d = 6 she waits for minute 45 and ends at 51.

**Why this example?** The same minute gives two different answers for baths that differ by one minute.

### Brute force

Step through the minutes one at a time. With values up to a billion and 20000 questions this is far too slow.

### Optimal

First check `d > w`. Then let `p = t mod (w + r)`, the minutes passed in the current cycle. If `p + d ≤ w`, the answer is `t + d`. Otherwise the next cycle starts at `t - p + w + r`, and the answer is that plus `d`. Use 64-bit numbers: the result can be near 4 billion.

## Writing The Solution

Read the input, call `finishMinute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-geyser-bath-finish-minu-run]]

The time complexity is O(1) per question and the extra space is O(1).

Common mistake: starting at once because the water is hot now, without looking at how much of the hot period is left.

**For a repeating timetable, take the remainder and handle one cycle.**
