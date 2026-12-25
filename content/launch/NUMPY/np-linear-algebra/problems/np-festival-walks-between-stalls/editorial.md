## Problem

**How many walks of exactly `k` steps lead from stall 1 to each stall?**

```text
Input   Output
1       1 0 1
3 5 2
0 0
4 0
8 0
```

The stalls form a line 1-2-3, so two steps from stall 1 either return or reach stall 3.

## Understand The Problem

- A path exists when the squared distance is at most `R²`; no square root is needed.
- A stall has no path to itself.
- `k` can be a million million, so the answer is taken modulo 1000003.

> **Note:** a walk may go back over the same path.

## Coming Up With The Solution

### Example 1: a small ring of stalls

Take four stalls joined in a ring 1-2-3-4-1. After 1 step the counts are `0 1 0 1`. After 2 steps each stall sends its count to its neighbours, giving `2 0 2 0`. After 3 steps it is `0 4 0 4`. Every step is one multiplication of the row by the table.

**Why this example?** the same step repeats, which is exactly what a matrix power does.

### Brute force

Check all pairs with two loops and multiply lists by hand. It is correct, but plain Python is slow for a 60 by 60 table, and stepping one by one never ends.

### Optimal

`xy[:, None, :] - xy[None, :, :]` gives every difference at once, so the squared distances are one sum. Fill the diagonal with 0. Then square the table repeatedly and multiply it into the result when the bit of `k` is set, taking `% 1000003` after every product. The numbers stay below about `6·10^13`, well inside `int64`.

## Writing The Solution

Read the input, call `walk_counts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n³ log k) and the extra space is O(n²).

Common mistake: calling `matrix_power` and reducing only at the end; `int64` wraps without any warning.

**Reduce inside the power, not after it.**
