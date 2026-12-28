## Problem

**Compare the model's accuracy with a guard who never looks, and with the mean of the hit rates of all kinds.**

```text
Input                 Output
1                     0.800000 0 0.700000 0.500000
10
0 0 0 0 0 0 0 1 1 2
0 0 0 0 0 0 0 0 1 0
```

The model is right 8 times of 10 and the lazy guard 7 times. The hit rates are 1, 0.5 and 0, so the balanced accuracy is only 0.5.

## Understand The Problem

- Accuracy counts every transfer once, so a common kind has a loud voice.
- Balanced accuracy counts every kind once, however rare it is.
- The lazy guard has a hit rate of 1 for his own kind and 0 for all the others.

> **Note:** With 2 kinds, the lazy guard always has a balanced accuracy of 0.5. With 4 kinds it is 0.25. That is a fair zero line for a model.

## Coming Up With The Solution

### Example 1: twenty transfers

18 are honest and 2 are fraud. The model gets 15 honest ones and both frauds right. Its accuracy is 17/20, which is 0.85. The lazy guard gets 18/20, which is 0.9. The model's hit rates are 15/18 and 2/2, so its balanced accuracy is about 0.917, against 0.5 for the guard.

**Why this example?** The guard wins on accuracy, though the model is clearly the more useful one.

### Brute force

For each kind, walk over all transfers and count. With 1,000 kinds and 50,000 transfers that is 50 million steps.

### Optimal

One call of `np.unique` gives the kinds, their sizes and the place of each transfer in the list of kinds. The first largest size belongs to the lazy guard. Then `np.bincount` over the places of the right guesses gives the hits of all kinds together. Divide hits by sizes and take the mean.

## Writing The Solution

Read the input, call `lazy_gap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Taking the mean over kinds that appear only in the guesses. They have no transfers, so they have no hit rate.

**Before you praise an accuracy, ask what a lazy guess would score.**
