## Problem

**Summarise each station and find the warmest day while ignoring failed readings.**

```text
Input   Output
1       3 32.0000 2
3 2     3 27.6667 2
30 25   2
34 29
32 29
```

All readings are present, so the means are 32 and 27.6667, both stations peak first on day 2, and day 2 is warmest.

## Understand The Problem

- `x` is not a temperature of zero; it is no temperature at all.
- A station or a day may have no reading.

> **Note:** the warmest day compares averages, not totals.

## Coming Up With The Solution

### Example 1: one hole, all cold

A station reads `x, -8, -3`. The count is 2 and the mean is -5.5. The highest reading is -3 on day 3. Had `x` been 0, day 1 would have looked hottest and the mean would be wrong.

**Why this example?** below zero, a fake 0 wins every maximum.

### Brute force

Build a list of real readings for every column and every row, then take sums, lengths and the first maximum. It is correct and takes one visit per cell, in Python loops.

### Optimal

`real = ~np.isnan(temps)` gives the counts by `sum(axis=0)`. For columns with a count above 0, `np.nanmean` and `np.nanargmax` along `axis=0` do the rest; `nanargmax` returns the first maximum and raises an error on an empty column, so those must be left out. For days, keep the rows that have any reading, take `nanmean` along `axis=1`, and map the winning position back to the real day number.

## Writing The Solution

Read the input, call `summarise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d * h) and the extra space is O(d * h).

Common mistake: replacing `NaN` with 0, or forgetting that the position inside the filtered rows is not the day number.

**The nan functions skip holes, but an all-hole slice is still your job.**
