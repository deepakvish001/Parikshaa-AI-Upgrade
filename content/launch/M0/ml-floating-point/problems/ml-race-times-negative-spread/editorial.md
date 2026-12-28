## Problem

**Repair a variance function that is right for stopwatch times and wrong for clock times.**

```text
Input                                                     Output
1                                                         2.375000 2.375000
2 4
10.50 12.00 11.00 14.50
1200000010.50 1200000012.00 1200000011.00 1200000014.50
```

Both races in sample 1 have the same gaps, so both variances are the same. The broken function finds only the first.

## Understand The Problem

- The formula in the broken function is true in exact maths, so small tests pass.
- A row is one race: the mean is taken along `axis=1`, one mean per race.
- We divide by `d`, the number of runners.

> **Note:** The name for this trouble is **catastrophic cancellation**: subtracting two nearly equal rounded numbers leaves mostly the rounding errors.

## Coming Up With The Solution

### Example 1: a machine with 4 digits

Times 1001 and 1003. The squares 1002001 and 1006009 are stored as 1002000 and 1006000, with mean 1004000. The mean 1002 squared is 1004004, also stored as 1004000. The difference is 0, but the true variance is 1. Taking 1002 off first leaves -1 and 1, whose squares have the mean 1.

**Why this example?** With only 4 digits you can see by hand what a float does at its 16th digit.

### Brute force

Exact fractions never round, so either formula works. They are far slower than floats.

### Optimal

Take each race's mean off with `keepdims=True`, so that the means stay a column and line up with the rows. The distances are small numbers with all their digits. Square them and average along the row.

## Writing The Solution

Read the input, call `time_spread`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n d).

Common mistake: Cutting negative answers off at 0. The minus sign was only the visible part; answers such as 512 stay wrong.

**Subtract first, while the numbers still have their digits, and square afterwards.**
