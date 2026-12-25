## Problem

**Find the smallest sum of rises over all lists of counts that fit the diary.**

```text
Input   Output
5 3 5   3
9 9
0 10
8 8
0 3
6 7
```

The count can stay at 9, drop to 8 and then to 3. The last day needs 6, so one rise of 3 is paid.

## Understand The Problem

- `l[i]` and `r[i]` bound the count of day `i`.
- `x` limits one rise and `y` limits one fall.
- Only rises are added to the answer.

> **Note:** A day range alone is not enough, because later days also limit today.

## Coming Up With The Solution

### Example 1: a late demand

Take x = 2, y = 2 and four days with ranges 0 to 0, 0 to 9, 0 to 9 and 6 to 6. Going backwards, day 3 must be at least 4, day 2 at least 2 and day 1 at least 0. So the counts are 0, 2, 4, 6 and the arrivals are 6.

**Why this example?** The first three ranges look free, but the last day fixes what they must do.

### Brute force

For every day, keep the best arrivals for each possible count and try all pairs of neighbours. Counts go up to a billion, so this is impossible.

### Optimal

Compute from the back the good counts of each day, those from which the diary can be finished. They form a range: its bottom is at least the next bottom minus `x`, its top at most the next top plus `y`. If a range is empty, print -1. Otherwise start at the first top, since being higher never hurts. On each next day keep the count if it is good, else move it to the nearest end of the range. Every rise made this way is forced.

## Writing The Solution

Read the input, call `fewestArrivals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heron-island-diary-fewest-arri-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: going forward only and clamping the count to today's range.

**First learn what stays possible, then be lazy.**
