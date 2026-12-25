## Problem

**Count the days on which at least `k` landings lie inside the last `w` days.**

```text
Input      Output
4 2 5      5
7 2 4 14
```

After sorting, the days are 2, 4, 7, 14. The pair 2 and 4 gives days 4 to 6, the pair 4 and 7 gives days 7 and 8, and the last pair gives nothing, so 5 days.

## Understand The Problem

- A landing on day `x` is fresh from day `x` to day `x + w - 1`.
- The days can be in any order, and several landings may share a day.
- Days after the last landing count too.

> **Note:** Days go up to a billion, so we must work with stretches of days, never with single days.

## Coming Up With The Solution

### Example 1: two groups that overlap

Take `k = 2`, `w = 6` and sorted days 1, 3, 5. The first two landings are both fresh on days 3 to 6. The next two are fresh on days 5 to 8. The stretches share days 5 and 6, so the answer is 6, from day 3 to day 8, and not 8.

**Why this example?** Two stretches overlap, so plain adding gives a wrong total. It also shows that the end of a stretch comes from the older landing of the group.

### Brute force

Try every day from 1 upwards and count the landings in its window. With days near a billion and 80000 landings this never ends.

### Optimal

Sort the days. She is current on day `d` exactly when some `k` neighbouring landings are all fresh on `d`. The group starting at place `i` is fresh from `days[i+k-1]` to `days[i] + w - 1`. Starts and ends only move right as `i` grows. So keep the last day already counted, begin each new stretch after it, and add its length if it is not empty.

## Writing The Solution

Read the input, call `currentDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cadet-landing-recency-current-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting to skip the part of a stretch that is already counted, or ending it at `days[i] + w`.

**Turn each group of k events into a time stretch, then join the stretches.**
