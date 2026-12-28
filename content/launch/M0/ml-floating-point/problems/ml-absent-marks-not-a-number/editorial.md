## Problem

**Give each subject's average and count over its real marks only.**

```text
Input                   Output
1                       70.000000 25.000000 50.000000 0.000000
3 4                     3 2 2 0
80.00 nan 40.00 nan
60.00 50.00 inf nan
70.00 0.00 60.00 -inf
```

Subject 2 holds an absent child, 50 and 0. The 0 is a real mark, so the average is 50 / 2 = 25 and the count is 2.

## Understand The Problem

- `nan` and `inf` spread: one of them in a sum makes the whole sum bad.
- The number to divide by is different for each subject.
- A subject with no real mark has count 0 and must not be divided.

> **Note:** Real data almost always has holes. If they stay in, a model that trains on them soon has only `nan` inside.

## Coming Up With The Solution

### Example 1: a week of class tests

Take the column 40, `nan`, 0, 80, `inf`. The finite marks are 40, 0 and 80. Their total is 120 and their count is 3, so the average is 40. Dividing by all 5 rows would give 24.

**Why this example?** It has both kinds of bad cell and a real 0 that must stay.

### Brute force

For each subject walk down the children with an `if`. This is correct, but the Python loop is slow for a large table.

### Optimal

Ask the whole table which cells are finite. That table of `True` and `False`, added down each column, is the count. Put 0 in the bad cells of a copy, so they add nothing, and add down each column. Divide total by count. Where the count is 0 the total is 0 as well, so dividing by 1 gives the 0.0 we want.

## Writing The Solution

Read the input, call `subject_averages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n · d).

Common mistake: Using `np.nanmean`. It skips `nan`, but `inf` stays in and the average becomes `inf`.

**First mark what is real, then let the same marks choose the sum and the count.**
