## Problem

**Compute loss percents for every month and every feeder without ever dividing by zero.**

```text
Input     Output
1         25.00 0.00
2 2       -1.00 -1.00
400 400   12.50 -1.00
0 0
300 400
0 0
```

Feeder 0 sent `400` units in each month and billed `300` and `400`, so the months show `25.00` and `0.00`. Over both months `100` of `800` units are lost. Feeder 1 sent nothing, so every value is `-1.00`.

## Understand The Problem

- A shut month still counts in the totals; it just adds `0` to both.
- `overall` comes from total units, not from the monthly percents.

> **Note:** a cell with `sent = 0` has `billed` equal to `0` too, so the division there would be `0 / 0`.

## Coming Up With The Solution

### Example 1: a small month and a big month

A feeder sends `10` units and bills `5`, then sends `990` and bills `990`. The months show `50` and `0` percent. Their mean is `25`, but only `5` of `1000` units were lost, which is `0.5` percent.

**Why this example?** the total weighs each month by how much was sent.

### Brute force

Loop over every cell, use `if sent == 0` and divide otherwise; add up each row for the overall value. Right, but slow Python work per cell.

### Optimal

A ufunc can write into an array you give it with `out`, and `where` says which cells to compute. Fill `out` with `-1.0` first, and call `np.divide` with `where=s > 0`: unsafe cells are never divided and keep `-1.0`. The same helper serves both answers: once on the tables, once on the row totals that `np.add.reduce(..., axis=1)` gives.

## Writing The Solution

Read the input, call `loss_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f * m) and the extra space is O(f * m).

Common mistake: using `where` without your own `out`; the skipped cells then hold whatever was in memory.

**With `where`, always supply `out` with the value you want for the skipped cells.**
