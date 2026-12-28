## Problem

**Repair a hand-written training loop so that every batch makes one step from its own gradient.**

```text
Input         Output
1             1.880000 1.240000
2 1 1 1 0.1
1
2
3 5
0 0
```

The second row alone asks for a step of 1.28 on the weight. The program as found also repeats the first row's 0.6, and so it ends at 2.48.

## Understand The Problem

- `size` may be larger than `n`; then each epoch is one batch.
- A short last batch divides by its own number of rows.
- The bias has a gradient too, and it needs the same care.

> **Note:** Large training tools add gradients up on purpose, so that several small batches can act as one big batch. That is why they ask you to clear them yourself.

## Coming Up With The Solution

### Example 1: one row, three epochs

The row is x = 1 with price 8, the rate is 0.25, and both numbers start at 0. The error is -8, the gradients are -16, and both numbers become 4. The prediction is 8, the error is 0, and epochs 2 and 3 change nothing. With the old -16 still in the sum they would become 8 and then more.

**Why this example?** A model that already fits must stand still. It is the quickest test of any training loop.

### Brute force

Plain loops over batches, features and rows, with each gradient made as a fresh sum. The cost is the same number of multiplications, only slower in Python.

### Optimal

Compare the program's gradient with one worked out from the present batch alone. They agree at batch 1 and part at batch 2 by exactly the gradient of batch 1. So the sum is never emptied. Put `grad_w` and `grad_b` back to zero as the first thing in the batch loop, or assign with `=` in place of `+=`.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs · n · d) and the extra space is O(size + d).

Common mistake: Clearing once per epoch. It looks right when an epoch is one batch, and piles up again with two.

**One batch, one fresh gradient, one step.**
