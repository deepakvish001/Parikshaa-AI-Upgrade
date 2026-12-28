## Problem

**Average the weights at the ends of the late cycles, give the new model statistics of its own, and guess with it.**

```text
Input             Output
1                 1.00000000
3 1 1             1.00000000
1 1 1 2 2         1.00000000
5 5 5 5 5 5 5 5   0.99999000
1 1 1 0 2 1 2 1   4.00000000 9.99997000
3 1 1 2 2 1 4 1
0
1
0.5
1
```

The averaged model sends the training rows to 0 and 2, so mean 1 and variance 1 follow, and the test row 0.5 lands exactly on the mean.

## Understand The Problem

- Step `s` is a stop when `s - skip` is a positive multiple of `cycle`.
- The statistics are found from `train` only.
- The gains, shifts and the last layer are averaged like all other weights.

> **Note:** The stops lie around a wide valley. Their middle is often flatter and works better on new data than any one of them.

## Coming Up With The Solution

### Example 1: why old statistics fail

One unit has the weight 1 at one stop and 3 at the next. The rows are 0 and 2. The two variances are 1 and 9, with average 5. The averaged weight is 2, the outputs are 0 and 4, and the true variance is 4.

**Why this example?** Even in the first layer, the average of the variances is not the variance of the average.

### Brute force

Take each unit alone and sum over the rows in plain loops. The order of the layers is the same, but every product is done one number at a time.

### Optimal

Slice the stops out of the run and average them. Send all training rows through: at layer 1 take the mean and variance, normalise with them at once, and only then reach layer 2. Keep both pairs. The test rows use the same function with the kept pairs.

## Writing The Solution

Read the input, call `average_late_runs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · size + (n + m) · (d · a + a · b)) and the extra space is O(size + (n + m) · (a + b)).

Common mistake: Saving the averaged weights and shipping them with the statistics of the last step. The code runs, and the guesses are quietly wrong.

**New weights need new statistics, found from the first layer to the last.**
