## Problem

**Rebuild the mean and the variance of a whole batch from the short reports of its workers.**

```text
Input            Output
2                0.333333333
2 2              3.000000000 6.000000000 2.000000000
3 1              10.000000000 0.750000000 0.500000000
2.0000 10.0000   0.750000000
6.0000 10.0000   5.000000000 2.000000000 2.000000000
4.0000 1.0000
0.0000 0.0000
1 1
4
5.0000
2.0000
```

The three rows of worker 1 are 1 away from the merged mean 3 and the row of worker 2 is 3 away. So the variance is (3 · (4 + 1) + 1 · (0 + 9)) / 4 = 6.

## Understand The Problem

- Each variance is measured around the worker's **own** mean.
- `var` weighs workers by their rows; `plain` and `share` do not.
- A worker with one row always reports variance 0.

> **Note:** With 2 rows a worker, `share` is one half: levelling with such a table uses a spread that is much too small. That is why workers share their statistics when batches are small.

## Coming Up With The Solution

### Example 1: two workers, rows 1, 3 and 8

Worker 1 holds 1 and 3: mean 2, variance 1. Worker 2 holds 8: variance 0. The merged mean is 12 / 3 = 4. The variance is (2 · (1 + 4) + 1 · (0 + 16)) / 3 = 26 / 3. From the rows: (9 + 1 + 16) / 3, the same.

**Why this example?** One worker has a spread of its own and the other only a gap, so both parts are seen alone.

### Brute force

Invent rows with the same count, mean and variance and use the definition. It is right, but it does work for every row again.

### Optimal

Measured from a point other than its own mean, a table's average squared distance grows by exactly the squared gap to that point, because the cross terms add up to 0. Weigh own variance plus squared gap by the counts.

## Writing The Solution

Read the input, call `merge_tables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K · D) and the extra space is O(K · D).

Common mistake: Using mean of squares minus square of the mean. With means near a million the squares are near 10 to the 12, and a variance of 0.04 drowns in rounding.

**The spread of the whole is the spread inside the parts plus the spread between them.**
