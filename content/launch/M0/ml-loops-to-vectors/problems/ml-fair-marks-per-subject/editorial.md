## Problem

**Change every mark so that it says how far it is from its subject's average, measured in ranges of that subject.**

```text
Input     Output
2         0.500000 -0.333333
3 2       0.000000 -0.333333
80 20     -0.500000 0.666667
60 20     0.000000 0.500000 -0.500000
40 26     0.000000 -0.500000 0.500000
2 3
50 8 10
50 4 30
```

The first subject has average 60 and range 40, so 80, 60 and 40 become 0.5, 0 and -0.5.

## Understand The Problem

- Average and range belong to a subject, so there are `d` of each.
- A subject with equal marks has range 0, and its fair marks are 0.

> **Note:** Learning programs do this to their data first. Without it, a column with large numbers would count for more only because its numbers are large.

## Coming Up With The Solution

### Example 1: two running games

Two children have 10 and 14 points in one game and 200 and 300 in the other. The averages are 12 and 250, the ranges 4 and 100. The first child gets -2 / 4 = -0.5 and -50 / 100 = -0.5. The second gets 0.5 and 0.5.

**Why this example?** The games use very different numbers, yet the fair marks come out the same.

### Brute force

Go subject by subject and mark by mark in Python loops. The answer is right, but every one of the 60,000 marks costs a slow Python step.

### Optimal

Take the average, the highest and the lowest mark along axis 0. Each result has shape `(d,)`. The table has shape `(n, d)`, so the last axes fit and NumPy uses the row for each child. Before the division put 1 where the range is 0. The top is 0 there, so the answer stays 0.

## Writing The Solution

Read the input, call `fair_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d) and the extra space is O(n * d).

Common mistake: Leaving out the axis. `marks.mean()` is one number for the whole table. It also broadcasts without an error, so nothing warns you.

**Get one row of facts, then let it meet every row of the table.**
