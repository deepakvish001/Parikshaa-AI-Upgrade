## Problem

**Cut the frames into k batches so that the weakest batch, after losing its brightest frame, is as strong as possible.**

```text
Input         Output
6 2           5
3 8 2 5 4 6
```

With two batches, `3 8 2` gives 13 − 8 = 5 and `5 4 6` gives 15 − 6 = 9. Reaching 6 in both batches is impossible, so 5 is the answer.

## Understand The Problem

- Every frame is used, and the batches are blocks in the given order.
- Exactly one brightest frame leaves each batch.
- A one-frame batch is worth 0.

> **Note:** Extra frames never hurt a batch: adding x raises the total by x and the maximum by at most x.

## Coming Up With The Solution

### Example 1: a strong frame in the middle

Take `4 4 20 4 4` and two batches. For target 4, the first batch closes after `4 4`. Then `20 4` has quality 4 and closes. The last `4` joins it. Two batches, so 4 works.

**Why this example?** The bright frame is dropped from its batch and does not help it at all.

### Brute force

Try all places for the k − 1 cuts. With 100000 frames the number of ways is astronomically large.

### Optimal

If quality T is reachable, so is every smaller value, so binary search T between 0 and the total divided by k. To test T, walk left to right keeping the batch total and maximum, and close the batch as soon as total − maximum reaches T. Closing early leaves the most frames for later batches. Leftover frames join the last batch without lowering it. T works if at least k batches were closed, since neighbouring batches can be merged.

## Writing The Solution

Read the input, call `bestWorstQuality`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sky-frames-weakest-batch-quali-run]]

The time complexity is O(n log(sum of a)) and the extra space is O(n).

Common mistake: forgetting to reset the maximum when a new batch starts.

**When growing a block never hurts it, a greedy check plus binary search solves "maximise the smallest".**
