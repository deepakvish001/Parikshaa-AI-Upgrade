## Problem

**From one marks table, find the total of every child and the average of every subject.**

```text
Input      Output
2          210.000000 180.000000
2 3        50.000000 80.000000 65.000000
60 70 80   10.000000 20.000000 33.000000
40 90 50   21.000000
3 1
10
20
33
```

The first child has 60 + 70 + 80 = 210. The first subject has 60 and 40, whose average is 50.

## Understand The Problem

- A row is a child, so there are `n` totals.
- A column is a subject, so there are `d` averages, each divided by `n`.

> **Note:** Learning programs keep their data in the same form: one row for each example and one column for each thing measured. Asking "which axis goes away?" will help you every day.

## Coming Up With The Solution

### Example 1: two friends and three games

Points 4, 1, 7 for the first friend and 2, 9, 1 for the second. Across the rows the totals are 12 and 12. Down the columns the sums are 6, 10 and 8, and divided by 2 friends the averages are 3, 5 and 4.

**Why this example?** There are two friends and three games, so the two answers have different lengths and cannot be mixed up.

### Brute force

Two loops inside each other visit every mark, once for the totals and once for the averages. For 60,000 marks this works, but it is long to write and slow in Python.

### Optimal

Decide what should be left. One number for each child means the subjects are added up, so the sum runs along axis 1. One number for each subject means the children are added up, so the mean runs along axis 0. The mean divides by the length of the axis that goes away, which is `n`.

## Writing The Solution

Read the input, call `totals_and_averages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d) and the extra space is O(n + d).

Common mistake: Reading `axis=0` as "for each row". It names the axis that disappears, not the one that stays. A square table hides this, because both answers then have the same length.

**Name the axis you want to lose.**
