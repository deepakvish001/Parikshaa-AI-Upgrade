## Problem

**Repair a two-layer network so that every dancer gets the right shares for any table size.**

```text
Input     Output
1         0.50000000 0.50000000
2 3 2 2   0.88079708 0.11920292
1 2 0
0 1 1
1 0
0 1
1 -1
0 -1
1 0
0 2
1 0
```

The scores are (2, 2) and (2, 0). Dividing each row by its own total gives 0.5 and 0.5, then 0.8808 and 0.1192.

## Understand The Problem

- A row is a dancer and a column is a unit or a prize.
- `b1` has one number per hidden unit, the same for all dancers.
- The shares of one dancer add up to 1.

> **Note:** Broadcasting is NumPy's way of stretching a small array over a big one. It never asks what a row means, so sizes that agree by chance hide a mistake.

## Coming Up With The Solution

### Example 1: two dancers, two prizes

Take the exp values (1, 3) and (6, 2). The row totals are 4 and 8. Right: (0.25, 0.75) and (0.75, 0.25). With flat totals (4, 8) the columns are divided: (0.25, 0.375) and (1.5, 0.25). A share of 1.5 is impossible.

**Why this example?** The table is square, so the wrong division gives no error at all.

### Brute force

Loops over one dancer, one unit and one prize are correct because every index is written out, but Python loops are slow for big tables.

### Optimal

Write the shape beside each line. `X @ W1` is `(n, h)`, and `b1` of shape `(h,)` already meets its columns, so the reshape must go. The totals must be `(n, 1)`, so `keepdims=True` is needed. Both repairs are small; finding them needs sizes that all differ.

## Writing The Solution

Read the input, call `dance_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n h (d + c)) and the extra space is O(n (h + c)).

Common mistake: Changing the axis until the error disappears. Adding down the columns runs for every size and shares a prize among dancers.

**Test with n, d, h and c all different, and wrong shapes cannot hide.**
