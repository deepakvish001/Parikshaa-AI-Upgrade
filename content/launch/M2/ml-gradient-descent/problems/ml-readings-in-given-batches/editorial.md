## Problem

**Train a linear model batch by batch in given orders, and report the loss of all rows after each epoch.**

```text
Input         Output
1             0.048520833 0.032848311 1.412525000 0.579275000
3 1 2 0.1 2   1.282592593 0.280732510 1.108888889 0.480000000
2 3
1 2
2 3
3 5
0 1 2
2 1 0
```

Size 2 makes two updates an epoch and ends at loss 0.033, while size 3 makes only one and ends at 0.281.

## Understand The Problem

- Each row of `orders` belongs to one epoch and holds every row once.
- A short last batch is averaged over its own rows.
- The losses belong to the end of the epochs, not to the batches.

> **Note:** Size 1 is stochastic descent and size n is full-batch descent. One function covers both ends.

## Coming Up With The Solution

### Example 1: rows (1, 2) and (2, 3), size 1, rate 0.1

From zero, row (1, 2) has miss -2: w = 0.2, b = 0.2. Row (2, 3) now has miss 0.6 - 3 = -2.4: w = 0.2 + 0.48 = 0.68, b = 0.44. Together in one batch the rows would give w = 0.4, b = 0.25.

**Why this example?** The second row already sees the weights that the first one changed.

### Brute force

Walk through the order row by row with loops over the features. With 40,000 row visits and 20 features that is about 1.6 million small steps and as many again for the losses.

### Optimal

For each epoch take slices of its order. One product gives the misses of a slice; from them come the slope of `w`, `miss @ X[pick]` over the length of the slice, and the slope of `b`, the mean miss. Both use the old values. After the last slice, one product over all rows gives the loss.

## Writing The Solution

Read the input, call `train_in_batches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(E · n · d) and the extra space is O(n + d).

Common mistake: Dividing by `size` in the last batch. With 5 rows and size 4 the last row would then count for a quarter only.

**Average over the rows you really hold, and measure the loss when the epoch is over.**
