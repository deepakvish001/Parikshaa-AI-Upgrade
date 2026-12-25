## Problem

**How do you turn two ball by ball lists of different length into one table of runs per over?**

```text
Input             Output
1                 2
8 6 1             7 2
1 0 4 0 0 2 6 1   7 0
0 0 1 1 0 0       7 2
                  7 0
```

A started two overs and B only one, so the sheet has 2 rows and B's second row is 0.

## Understand The Problem

- Over `i + 1` is the balls from `6i` to `6i + 5`.
- The longer innings decides the number of overs.

> **Note:** a part of an over is still an over, so round up.

## Coming Up With The Solution

### Example 1: a short chase

Let A have 7 balls of 1 run and B have the balls 2 and 3. The longer is 7, so both are padded to 12. In rows of 6, A gives sums 6 and 1, B gives 5 and 0. Stacked as columns: `6 5` and `1 0`. With `p = 1`, `first` is `6 5` and `rest` is `1 0`.

**Why this example?** it has a half over and two innings of different lengths.

### Brute force

Loop over the overs, slice 6 balls of each team, sum them, and add to the right total. It is O(x + y) and correct, but each sum is its own Python step.

### Optimal

Round the longer length up to a multiple of 6 with `(m + 5) // 6 * 6`. Join `np.zeros` of the missing length to each team, then `reshape(-1, 6)` puts one over in each row, and `sum(axis=1)` gives the runs per over. `np.stack(..., axis=1)` makes the two results the two columns. `np.split(sheet, [p])` cuts before row `p`; if there are fewer rows, the second piece is empty and its sum is `0 0`.

## Writing The Solution

Read the input, call `over_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(x + y) and the extra space is O(x + y).

Common mistake: stacking into two rows and then calling `reshape(-1, 2)`. The shape is right, but the numbers are in the wrong places.

**Pad, fold, add, then stack.**
