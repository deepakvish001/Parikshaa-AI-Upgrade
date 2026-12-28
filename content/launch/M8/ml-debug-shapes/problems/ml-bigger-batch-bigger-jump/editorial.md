## Problem

**Repair a pass of mini-batch training so that the length of a step does not depend on how many rows a batch has.**

```text
Input        Output
1            1.50000000 1.50000000
2 1 2 0.25
1 2
1 4
```

The misses are -2 and -4. Averaged over two rows both gradients are -6, so both parameters move from 0 to 1.5.

## Understand The Problem

- The loss of a batch is a mean, so its gradient is a mean too.
- The last batch may be shorter and has its own number of rows.
- The bias has a gradient of the same form as the weights.

> **Note:** With one row, sum and mean are the same number. That is why a test with batches of 1 never shows the fault.

## Coming Up With The Solution

### Example 1: the same train noted three times

One row x = 1, y = 4, starting at 0: gradient 2·(-4) = -8. Three copies add up to -24, but their mean is still -8. With rate 0.1 the right step is 0.8, the found one 2.4.

**Why this example?** Copies carry no new information, so a right step must not change.

### Brute force

Loop over the rows of a batch, add up each derivative and divide by the count. It is right but slow in plain Python.

### Optimal

`rows.T @ miss` adds up over the batch in one product. Divide it, and the sum of the misses, by `len(rows)`, and leave the rest alone.

## Writing The Solution

Read the input, call `one_pass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n + k).

Common mistake: Dividing by `size`. It works until the last batch is shorter, and then that step is too small. Lowering the rate only hides the fault for one batch size.

**If the loss is a mean, every gradient must be the same mean.**
