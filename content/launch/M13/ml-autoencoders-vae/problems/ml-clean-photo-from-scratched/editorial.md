## Problem

**Repair a training step so that it measures the output against the clean photo, with one honest mean for hidden and one for visible pixels.**

```text
Input          Output
1              0.875000 1.000000 0.500000
1 3 1 0 0.75   0.750000 -4.500000 0.000000
2 4 1
0 1 0
1
1
1
0
1 1 0
0 0 1
```

The hidden pixel should be 4 and the output is 3, so the hidden loss is 1 even though a black scratch stood there.

## Understand The Problem

- The network sees the scratched photo; only the loss sees the clean one.
- Each group of pixels is divided by its own count, over the whole batch.
- A group with no pixel gives 0.

> **Note:** On visible pixels the scratched and the clean photo are equal, so the wrong target does harm only at the scratches.

## Coming Up With The Solution

### Example 1: a photo of four pixels

The clean photo is 1, 2, 3, 4 and pixel 4 is scratched to 0. The output is 1, 2, 2, 1. The hidden loss is (1 - 4) squared, 9. The visible loss is (0 + 0 + 1) / 3, about 0.333. The faulty program gives (1 - 0) squared over 4, which is 0.25, for the hidden part.

**Why this example?** The output is poor at the scratch, yet the faulty number is the smaller one.

### Brute force

Go pixel by pixel, put the squared differences in two lists, and add each pixel's share to the gradient. It is right but takes `n * d * k` slow steps.

### Optimal

Two lines change. The difference is `y - X`, not `y - s`. Every pixel gets the share `w` over the hidden count or `1 - w` over the visible count. The gradient by `V` is twice the inner numbers, transposed, times the differences with their shares, so it is repaired by the same two changes.

## Writing The Solution

Read the input, call `restore_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d * k) and the extra space is O(n * (d + k)).

Common mistake: Repairing the loss and leaving the gradient. The report looks right and the training still learns to paint scratches.

**Show the damage, but score against the truth.**
