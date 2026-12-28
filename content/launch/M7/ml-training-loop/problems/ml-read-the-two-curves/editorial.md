## Problem

**Name the first fault whose rule fits the two loss curves, and the epoch where it starts.**

```text
Input                      Output
3                          overfit 4
6 0.5 2                    blown 3
1.0 0.8 0.6 0.4 0.3 0.2    stuck 3
1.1 0.9 0.7 0.75 0.8 0.9
4 0.5 2
1.0 0.7 1.5 nan
1.1 0.8 1.2 nan
5 0.5 2
2.0 1.0 0.9 0.9 0.9
2.1 1.2 1.1 1.1 1.0
```

In case 1 validation is best at epoch 3, ends more than 10 percent higher, and training is still falling, so it is `overfit` from epoch 4.

## Understand The Problem

- The order matters: a run that blew up is not judged by its later numbers.
- `leak` looks only at the stretch that touches the last epoch.
- `stuck` means flat for `wait` epochs, `short` means training ended too early.

> **Note:** The rules are a first guess, not a proof. Dropout, for example, also lifts the training loss above the validation loss.

## Coming Up With The Solution

### Example 1: a noisy run

Training 3.0, 2.0, 2.1, 1.5, 1.49 with `good` 1 and `wait` 1. From the end, the smallest later losses are 1.49, 1.49, 1.49, 1.49, none. Epoch 2 fails, because 1.49 is below 1.98. Epoch 4 passes, because 1.49 is not below 1.485. One epoch follows it: `stuck 4`.

**Why this example?** Epoch 3 is higher than epoch 2, yet learning went on; only a look at all later epochs shows it.

### Brute force

Read the rules literally. For each epoch the smallest earlier loss is found again, and the plateau rule looks at all later ones. With 40,000 epochs that is up to 800 million looks.

### Optimal

A running minimum from the front holds the smallest earlier loss for every epoch. A running minimum from the back holds the smallest later loss. The stretch of `leak` starts right after the last epoch that breaks its condition. Each rule is then one comparison of whole arrays, so the work is a few passes.

## Writing The Solution

Read the input, call `read_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(E) and the extra space is O(E).

Common mistake: Comparing with the neighbour epoch only. Real curves shake, and a blow-up can climb slowly.

**Judge an epoch against the best before it and the best after it, not against its neighbour.**
