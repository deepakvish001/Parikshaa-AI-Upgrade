## Problem

**Blend each photo with its partner and score the blend against both labels, each to its share.**

```text
Input           Output
1               3.00000000 2.00000000
2 2 2           2.00000000 4.00000000
4.00 0.00       0.69314718 1.54858735
0.00 8.00
0 1
1 0
0.7500 0.5000
1.00 0.00
0.00 1.00
0.00 1.00
```

Row 0 becomes (3, 2) with two equal scores, so its loss is log 2. Row 1 becomes (2, 4) and has half of a large and half of a small loss.

## Understand The Problem

- Partners come from the original batch, also when they were blended themselves.
- Each row has a share of its own, used for the photo and for the loss.
- The loss is given for each row, not as a mean.

> **Note:** Mixup keeps the model from being too sure: halfway between two photos it should say half and half.

## Coming Up With The Solution

### Example 1: one blend with two classes

Photos 10 and 2, share 0.25: the blend is 2.5 + 1.5 = 4. With weights 0.5 and 0 the scores are 2 and 0. The losses are 0.127 for class 0 and 2.127 for class 1. With labels 0 and 1 the row loses 0.032 + 1.595 = 1.627.

**Why this example?** The unlikely label has the larger share here, so the loss is high.

### Brute force

Write loops over rows, entries and classes. That is right, but slow in plain Python for real batches.

### Optimal

Turn the shares into a column, so they stretch along each row, and blend `x` with `x[perm]`. Take the largest score of each row away; every exponential is then at most 1 and the sum is at least 1. The log chance is the shifted score minus the log of that sum. Pick two entries per row with index arrays and blend them.

## Writing The Solution

Read the input, call `blend_and_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d · k) and the extra space is O(n · (d + k)).

Common mistake: Working out the chances first and taking their log later. A tiny chance is stored as 0 and its log is infinite.

**Blend the photos and the losses with one share, and stay in logs.**
