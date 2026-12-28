## Problem

**From the mean loss of every step, find the true mean loss of every epoch, the steps in an epoch and the place of one step.**

```text
Input         Output
1             3 2 1
5 2 1 2 4     2.400000 1.600000
1 2 6 1 1 4
```

Five rows in batches of 2 give batches of 2, 2 and 1 rows. The totals of epoch 1 are 2, 4 and 6, together 12 over 5 rows, so 2.4. The plain average of 1, 2 and 6 would be 3.

## Understand The Problem

- The number in the book is a mean, so the size of the batch is hidden in it.
- With `keep_last` false the leftover rows add no loss, and they are not counted either.
- The step number runs on through all epochs and starts at 1.

> **Note:** The same care is needed for validation loss and accuracy. Two runs with different batch sizes can be compared only by the true mean.

## Coming Up With The Solution

### Example 1: ten rows, four at a time

The batches have 4, 4 and 2 rows, with mean losses 1, 2 and 8. The totals are 4, 8 and 16, together 28, and 28 / 10 = 2.8. The plain average says 11 / 3 = 3.67. Step 6 is 5 when counted from 0: 5 // 3 = 1 and 5 % 3 = 2, so epoch 2, batch 3.

**Why this example?** The short batch has the largest loss, so the two averages lie far apart.

### Brute force

Replay the training and take rows off a pile, batch by batch. It is right, but the row counts are worked out again in every epoch.

### Optimal

The row counts are the same in every epoch: `size` everywhere and `n % size` in the last place, if there is a leftover to keep. Put `losses` in a table with one row for each epoch, multiply by the counts, add along the row and divide by the sum of the counts.

## Writing The Solution

Read the input, call `epoch_book`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps) and the extra space is O(steps).

Common mistake: Dividing by `n` after rows were left out. The loss then looks smaller than it is.

**A mean forgets its weight; give the weight back before you average again.**
