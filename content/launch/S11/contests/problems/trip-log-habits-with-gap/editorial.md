## Problem

**For each g, count the different runs that appear twice with at least g trips between.**

```text
Input   Output
5 3     3
abcab   2
0 2 3   0
```

In abcab only a, b and ab appear twice. ab has one letter between its copies, a and b have two. So g = 2 keeps two runs and g = 3 keeps none.

## Understand The Problem

- The two places must not overlap, even for g = 0.
- A run is counted once.
- Only its first and last place matter, because they are the farthest apart.

> **Note:** Runs of length L are a habit when last start − first start ≥ L + g.

## Coming Up With The Solution

### Example 1: a short log with many repeats

Take abaaba. The run a starts at 0, 2, 3, 5: spread 5, room 5 − 1 = 4. The run ab starts at 0 and 3, room 1. The run aba starts at 0 and 3, room 0. So aba is a habit only for g = 0.

**Why this example?** The same start pairs give different room to runs of different lengths, which is why a range of lengths is handled at once.

### Brute force

List every run with its first and last start. There are about a billion of them at n = 50000.

### Optimal

Sort the suffixes and take the LCP values. Each LCP interval holds the runs of lengths lo+1 to hi that start at exactly the suffixes inside it, so one spread d serves them all. Length L counts for g when L ≤ d − g, which gives max(0, d − lo − g) − max(0, d − hi − g) runs. Store +1 at d − lo and −1 at d − hi in one array. Two backward running sums then give the answer for every g.

## Writing The Solution

Read the input, call `countHabits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trip-log-habits-with-gap-run]]

The time complexity is O(n log² n + q) and the extra space is O(n).

Common mistake: taking the parent depth from the stack alone. The next LCP value can be the deeper parent.

**Group runs by LCP interval, and turn a threshold question into an array sum.**
