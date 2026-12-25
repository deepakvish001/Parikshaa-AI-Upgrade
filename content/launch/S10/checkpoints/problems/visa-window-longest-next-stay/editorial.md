## Problem

**For each arrival day, find how many days in a row the visitor may stay.**

```text
Input      Output
2 3 10 5   0 3 3
1 3
8 9
10 11 14
```

With a window of 10 days and a limit of 5, five days are used on day 10. From day 11 the first visit slides out of the window day by day, so 3 days fit.

## Understand The Problem

- The rule must hold on every day of the stay, not only on the first one.
- Each question starts again from the same past visits.
- Past visits are blocks of days, and they can be billions of days long.

> **Note:** The days of the new stay count inside the window too.

## Coming Up With The Solution

### Example 1: a rule of 4 days in any 6

Past visit is days 1 to 3, and the visitor returns on day 7. After 1 day the window 2..7 holds 3 days. After 2 days the window 3..8 holds 3. After 3 days, 4..9 holds 3. After 4 days, 5..10 holds 4. So 4 days fit, although only 2 were free on day 7.

**Why this example?** It shows that waiting inside the stay frees old days.

### Brute force

Add one day at a time and count the window again. A window can be a billion days, so this never finishes.

### Optimal

Going one day further adds one day to the window and removes at most one. So the count never falls, and the allowed lengths are exactly `1` up to some answer. Binary search it between `0` and `l`. For a length `d`, the last window starts at `s + d - w`. Count past days from there with prefix sums and a binary search over the visits, then add `d`.

## Writing The Solution

Read the input, call `longestStays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:visa-window-longest-next-stay-run]]

The time complexity is O((n + q · log l) · log n) and the extra space is O(n).

Common mistake: answering `l` minus the days used on day `s`. It ignores the days that fall out later.

**If a count only moves one way, check the end and binary search.**
