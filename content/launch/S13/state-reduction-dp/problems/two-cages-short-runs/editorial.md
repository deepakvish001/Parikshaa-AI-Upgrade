## Problem

**Share the jobs between two cages with short runs so that the total travel is the smallest.**

```text
Input     Output
6 2 3 3   29
6 4
7 10
4 5
6 8
7 3
4 9
```

Runs of jobs 1-2, 3-4 and 5-6 cost 11, 5 and 13, together 29. A run of three jobs is not allowed.

## Understand The Problem

- Empty travel and loaded travel both count.
- The loaded part `|from[i] - to[i]|` is the same in every plan.
- `limit` counts jobs in a row by one cage, not all its jobs.

> **Note:** The cage that did the last job is at `to[i]`, so its level never has to be stored.

## Coming Up With The Solution

### Example 1: three jobs, limit 2

Both cages start at level 1. The jobs are 1→5, 5→6 and 1→2, all given in this order. One cage does jobs 1 and 2 and travels 4 + 1 = 5. The other still rests at level 1 and does job 3 with travel 1. The total is 6.

**Why this example?** The resting level is fixed by the moment of the last change, here the start.

### Brute force

Store the resting level and the length of the run. That is about n · limit states for each job, far too many for n = 60000.

### Optimal

Let job `k` start a run. The other cage rests at `to[k - 1]`, so `k` alone describes the state. If the next change is at job `i`, the run has `i - k` jobs, at most `limit`. With prefix sums of the travel you need the minimum of `value[k] + |to[k - 1] - from[i]|` over a moving window. Two segment trees over levels hold `value - level` and `value + level`. For one level keep only the newest start: when it was made, both cages stood on that level, so changing cost no more than going on.

## Writing The Solution

Read the input, call `leastTravel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-cages-short-runs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: clearing a level when an old start leaves, although a newer start waits there.

**Describe a state by the moment that made it.**
