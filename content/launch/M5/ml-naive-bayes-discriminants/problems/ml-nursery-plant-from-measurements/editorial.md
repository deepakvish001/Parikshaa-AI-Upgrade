## Problem

**Fit a mean and a variance for each kind and each measurement, then name every unknown plant by its largest score.**

```text
Input         Output
1             0 -3.61208571
4 1 2 2 0.5   1 -4.30523289
0 2
0 4
1 8
1 12
5
6
```

For length 5, kind 0 gives log 0.5 - 0.919 - 2 = -3.612. Kind 1 gives log 0.5 - 1.612 - 3.125 = -5.430, so kind 0 is chosen.

## Understand The Problem

- The variance divides by the number of plants in the kind.
- `floor` replaces only the variances that are below it; the others stay as they are.
- The printed score belongs to the chosen kind.

> **Note:** The score treats the measurements as independent inside a kind, so each one adds its own term.

## Coming Up With The Solution

### Example 1: two kinds with the same mean

Both kinds have mean 10 and the same number of plants. Kind 0 has variance 1, kind 1 has variance 9. At 10 the distance terms are 0 and only the logs count: log 1 = 0 against log 9 = 2.197, so kind 0 wins. At 14 the terms are 0 + 16 against 2.197 + 1.778, so kind 1 wins.

**Why this example?** The means cannot separate the kinds here, only the spreads do.

### Brute force

Loop over plants, kinds and measurements and add the terms one by one. At the limits that is hundreds of thousands of slow Python steps.

### Optimal

Choose the rows of a kind and take the mean and the variance down the columns. This gives two tables with shape `(K, D)`. Raise small variances to the floor. Then let the unknown plants, shape `(m, 1, D)`, meet the tables, shape `(1, K, D)`, and sum over the last axis. The result has one score for each plant and kind.

## Writing The Solution

Read the input, call `name_plants`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(nD + mKD) and the extra space is O(nD + mKD).

Common mistake: Dropping the log of the variance because it looks like a constant. It differs from kind to kind, so it changes who wins.

**A wide kind reaches far, but it pays for its width at every point.**
