## Problem

**Repair a program for many listeners so that each listener's own weights add to 1.**

```text
Input     Output
1         0.422319 0.155362 0.422319
2 3 2 1   0.063379 0.468311 0.468311
1 0       20.000000
0 2       24.049316
1 0
0 1
1 1
10
20
30
```

The first listener's scores are 1, 0 and 1. Her softmax looks at these three only, so the two equal scores share the same weight.

## Understand The Problem

- `W` has one row for each listener and one column for each speaker.
- A row adds to 1. A column shows how much one speaker is heard, and can add to anything from 0 to `m`.
- A wrong axis gives no error, because both axes leave shapes that fit.

> **Note:** With as many listeners as speakers even the shapes of a careless version look right. Always test this kind of code with two different numbers.

## Coming Up With The Solution

### Example 1: two listeners, two speakers

Scores: row one 2 and 0, row two 1 and 1. Over the rows: 0.88 and 0.12, then 0.5 and 0.5. The broken program works down the columns: 0.73 and 0.27 in the first, 0.27 and 0.73 in the second. Its first row is 0.73 and 0.27, which adds to 1 here by pure luck, with the wrong numbers.

**Why this example?** It shows that rows adding to 1 is needed but does not prove that the map is right.

### Brute force

Handle one listener at a time in plain loops. It is right, but 60,000 cells with 8 products each are slow in Python.

### Optimal

The scores have shape `(m, n)`. Take the largest along axis 1 and the sum along axis 1, both with the axis kept as size 1, so that each row is shifted and divided by its own number.

## Writing The Solution

Read the input, call `listen_all`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m * n * (d + p)) and the extra space is O(m * n).

Common mistake: Repairing only the sum. If the largest score still comes from the column, each cell in a row is shifted by a different amount and the weights change.

**Ask who shares out the attention: the softmax runs over what is shared, the speakers.**
