## Problem

**Pick one cooking count `x` for all days so that stove, missing and spare plates cost the least.**

```text
Input    Output
3 1      4 132
4 10 3
10 6 3
20 5 4
```

At `x = 3` the cost is 146, at 4 it is 132, and at 5 it is 133, so 4 is the bottom.

## Understand The Problem

- `s[i]` is paid for each student without a plate on day `i`.
- `w[i]` is paid for each spare plate that day.
- `r · x · x` is paid once, not every day.

> **Note:** The best `x` need not be one of the student counts, because the stove charge grows with every plate.

## Coming Up With The Solution

### Example 1: two days and a dear stove

Take `r = 1`, one day with 6 students, `s = 9`, `w = 1`, and one day with 2 students, `s = 9`, `w = 1`. Going from 2 to 3 changes the cost by `5 + 1 - 9 = -3`. Going from 3 to 4 changes it by `7 + 1 - 9 = -1`. Going from 4 to 5 changes it by `9 + 1 - 9 = 1`. So 4 is best.

**Why this example?** The answer 4 is not a student count, it sits between 2 and 6.

### Brute force

Compute the whole cost for every `x` up to the largest `d`. That is a million values times 40000 days.

### Optimal

Look at the change from `x` to `x + 1`: the stove adds `r(2x+1)`, each day with `d <= x` adds `w`, and each day with `d > x` saves `s`. As `x` grows the first part grows, days move from saving to adding, so the change never decreases. A function like this is called convex: it falls, may stay flat, then rises. Binary search the first `x` whose change is at least 0, about 20 steps of one pass each.

## Writing The Solution

Read the input, call `bestPlates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-plates-cheapest-cou-run]]

The time complexity is O(n log D) and the extra space is O(n).

Common mistake: using `> 0`, which gives the last point of a flat bottom, or taking only the student counts as candidates.

**For a convex function, search the sign of the step, not the value.**
