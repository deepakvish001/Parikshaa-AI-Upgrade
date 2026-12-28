## Problem

**Send a table through the same block several times, once cleaning after each addition and once cleaning only the input of each step.**

```text
Input                    Output
1                        -1.000000 1.000000
2 2 2 1 0.000000000001   1.000000 -1.000000
1 3                      1.000000 5.000000
4 0                      6.000000 -1.000000
0.5 0.5
0 1
1 0
0 1
1 0
0 2
1 1
1 1
0 0
0 0
```

The order after returns rows of -1 and 1. The order before returns 1, 5 and 6, -1: the first numbers with small notes added.

## Understand The Problem

- `M` stands on the left because it mixes rows; `W1` stands on the right because it works inside a row.
- Mean and variance belong to one word, never to the table.
- Row 0 of `gain` and `shift` is for the norm of the mix step in both orders.

> **Note:** In post-norm every number is rescaled again and again. In pre-norm the table may keep growing with depth, which is why such models have a last norm at the end.

## Coming Up With The Solution

### Example 1: one row by hand

The row 2, 4, 6 has mean 4 and variance (4 + 0 + 4) / 3 = 2.6667. With a tiny eps the root is 1.6330, and the clean row is -1.2247, 0, 1.2247.

**Why this example?** Dividing by 2 instead of 3 would give -1, 0, 1, so the row shows which variance is meant.

### Brute force

Loops over passes, words and numbers. For 200 words of 100 numbers and 12 passes that is over a hundred million products.

### Optimal

Write one norm that works along the last axis and keeps that axis, so rows are cleaned all at once. Mix and think are matrix products. Then the two orders are two lines each, and only the place of the norm changes.

## Writing The Solution

Read the input, call `two_orders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(times · T d (T + h)) and the extra space is O(T (d + h)).

Common mistake: Writing x = N(x) and then x = x + f(x) for pre-norm. The path that should stay untouched is then cleaned as well.

**After: clean the sum. Before: clean the input, keep the sum.**
