## Problem

**Repair the tool so that an epoch counts as better only when it beats the kept epoch.**

```text
Input                       Output
1                           3 5 0.50000000
8 2 0
4 3 2 1.5 1 0.75 0.5 0.25
4 3 2.5 3.5 3 3.25 3 3.5
```

Epoch 3 has the lowest loss, 2.5, and the next two epochs stay above it, so the run stops at 5. The tool as found sees the fall from 3.5 to 3 and calls epoch 5 better.

## Understand The Problem

- `patience` counts epochs in a row that are not better.
- Lower by exactly `gain` is not better.
- The gap belongs to the kept epoch, not to the stop epoch.

> **Note:** Training loss falling while validation loss rises is the usual sign of learning the rows by heart. The gap between the two shows how far it has gone.

## Coming Up With The Solution

### Example 1: a wobbling climb

Validation 5, 2, 4, 3, 6 with patience 3 and gain 0. Epoch 2 is kept with 2. Then 4, 3 and 6 all stay above 2, so three epochs in a row fail and the run stops at 5. A tool that compares neighbours sees 3 below 4, keeps epoch 4 and starts counting again.

**Why this example?** One small dip on the way up is enough to show the fault.

### Brute force

From the kept epoch, look at the next `patience` epochs and jump to the first better one. If none is there, the window's end is the stop.

### Optimal

Keep one number to beat: the loss of the kept epoch. When an epoch is better, it is kept, its loss becomes the number to beat, and the count goes back to 0. Otherwise only the count grows. The program as found also moved that number after every epoch.

## Writing The Solution

Read the input, call `when_to_stop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Lowering the bar to the smallest loss seen, even when that epoch was not kept. Then a slow, steady fall never counts as a gain.

**The bar moves only with the kept epoch.**
