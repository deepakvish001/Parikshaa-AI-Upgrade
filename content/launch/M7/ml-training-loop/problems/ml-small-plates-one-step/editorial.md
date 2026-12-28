## Problem

**Repair the loop so that the slopes gathered over small plates give the same step as all rows of the group at once.**

```text
Input           Output
1               0.400000
4 1 2 2 1 0.1
0
3 1
1 1
1 1
1 1
1 5
```

Together the four rows have the mean miss -2, so the slope is -4 and `w` becomes 0.4. The plates' means are -1 and -5, and their mean -3 gives the wrong 0.6.

## Understand The Problem

- `mean_slope` already divides by the rows of its plate.
- A group ends after `group` plates or with the epoch.
- Nothing held in memory may cross from one epoch to the next.

> **Note:** There are two faults, and equal plates in full groups hide both. That is why the first four runs looked perfect.

## Coming Up With The Solution

### Example 1: plates of 2 and 1 rows

Slopes of three rows are 6, 2 and 10. The plates' means are 4 and 10. Their mean is 7, but the three rows have the mean 18 / 3 = 6. With sums: 2 times 4 is 8, plus 1 times 10 is 18, over 3 rows: 6.

**Why this example?** The row on the small plate counted as much as two rows, which is all that went wrong.

### Brute force

Join the rows of each group and take the big batch's step. It is the right answer to compare with, but it needs the memory that we do not have.

### Optimal

Multiply a plate's mean slope by its rows, which gives back a sum over rows. Add the sums and count the rows. When the group is full, or the plate was the epoch's last, divide the sum by the count, step, and set both back to 0.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs * n * d) and the extra space is O(d) beside the plate.

Common mistake: Repairing the weights and forgetting the leftover plates. Their old slopes then join the first group of the next epoch.

**Gather sums, not means, and divide once by what you really gathered.**
