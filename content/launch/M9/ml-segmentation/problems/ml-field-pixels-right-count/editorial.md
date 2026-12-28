## Problem

**Score a guessed label map against the true one by accuracy, IoU and Dice, leaving clouded pixels out.**

```text
Input       Output
1           0.800000 0.555556 0.600000
2 3 4 255   1.000000 0.666667 0.000000 -1.000000
0 1 1       1.000000 0.800000 0.000000 -1.000000
0 1 255
0 1 2
0 1 1
```

One of six pixels is clouded and one of the other five is wrong, so accuracy is 4/5. The means use classes 0, 1 and 2, because class 3 is nowhere.

## Understand The Problem

- The true label alone decides whether a pixel counts.
- An absent class shows `-1` and does not touch the means.
- A class that was guessed but never true scores 0 and does count.

> **Note:** For one class, Dice is never smaller than IoU: Dice equals 2 IoU / (1 + IoU). They rank two maps of one class the same way, but their means over classes can disagree.

## Coming Up With The Solution

### Example 1: a strip with one pond

Ten counted pixels, one of them pond; the guess says soil everywhere. Accuracy is 0.9. Soil shares 9 pixels in a union of 10: IoU 0.9. Pond shares 0: IoU 0. The mean IoU is 0.45.

**Why this example?** It shows a map that misses a whole class and still has high accuracy.

### Brute force

For every class walk over all pixels and test each one. With 20 classes and 180,000 pixels that is 3.6 million tests, slow in plain Python.

### Optimal

Keep only the pixels whose true label is not `ignore`. Count each label in the true map, each label in the guess, and each label where the two agree. The union is the first count plus the second minus the third. Divide where the union is above zero, and average over just those classes.

## Writing The Solution

Read the input, call `map_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H * W + K) and the extra space is O(H * W).

Common mistake: Cleaning the true map and forgetting the guess. The guesses under the cloud then make the union too large.

**Clean both maps with one table, then three counts per class are enough.**
