## Problem

**Train until the validation loss has not really improved for `patience` epochs in a row, and end with the weights of the best epoch.**

```text
Input        Output
1            4 2 1.500000 3.000000 2.000000
2 6 2 0.25
1 0
2 1 1
1.5 1 1
1.25 1 1
1.25 1 1
0.5 1 1
0.25 1 1
```

Epoch 2 is the last better one. Epoch 3 gains exactly 0.25, which is not enough, and epoch 4 gains nothing more. So the run stops after 4 epochs with the weights of epoch 2. The good losses later in the list are never seen.

## Understand The Problem

- "In a row" matters: one better epoch sets the count back to 0.
- The best loss moves only with a better epoch, so small gains can add up.
- `weights` is changed in place by the training, so it must be repaired in place too.

> **Note:** Patience is a bet. A small one saves time but may stop before a second fall of the loss; a large one costs epochs. The saved weights make waiting safe.

## Coming Up With The Solution

### Example 1: a slow week

Losses 3, 2.5, 2.75, 2.25, 2.5, 2.5 with patience 2 and `least` 0. Epochs 1 and 2 are better. Epoch 3 is tired: 1. Epoch 4 is better, so the count is 0 again. Epochs 5 and 6 are tired: stop, best epoch 4 with 2.25.

**Why this example?** One tired epoch in the middle does not end the run, two in a row do.

### Brute force

After every epoch go through all old losses again and keep every old copy of the weights. That is slow and needs memory for thousands of copies.

### Optimal

Keep four things: best loss, best epoch, a copy of the weights and the count of tired epochs. A better epoch renews all of them. Any other epoch adds 1 to the count, and at `patience` the loop ends. After the loop write `weights[:] = best`.

## Writing The Solution

Read the input, call `train_until_tired`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs * d) and the extra space is O(d).

Common mistake: Writing `best = weights` without a copy. Both names show the same array, so the "best" weights are always the newest ones.

**Remember a copy, wait a fixed time, and always go back.**
