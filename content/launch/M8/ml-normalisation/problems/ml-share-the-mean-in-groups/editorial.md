## Problem

**Level each group of neighbouring channels of each picture with its own mean and variance.**

```text
Input             Output
1                 -1.3416394 -0.4472131
2 2 1 2 0.00001   1.8944263 3.6832789
2 1 2             -0.5773501 -0.5773501
1 2               -0.1547002 4.4641007
0 1               -0.9999950 0.9999950
given             -0.9999900 2.9999900
1 3               0.0000000 0.0000000
5 7               -0.9999996 2.9999996
10 10
10 20
```

With one group picture 0 has mean 4, so channel 1 stays above channel 0. With two groups both channels become -1, 1 before gain and shift.

## Understand The Problem

- There are `N * G` means in all, one for each group of each picture.
- `gain` and `shift` have one number for each channel, even when several channels share a mean.
- The order of the asked `G` values is the order of the output.

> **Note:** Nothing depends on the other pictures, so this works for a batch of 1 or 2, where batch averages are too shaky.

## Coming Up With The Solution

### Example 1: four channels of one number, two groups

The channels are 2, 6, 10, 30 with gain 1, shift 0 and a tiny eps. Group one is 2, 6: mean 4, spread 2, so -1, 1. Group two is 10, 30: mean 20, spread 10, so -1, 1. With one group the mean is 12 and the spread 10.77: -0.928, -0.557, -0.186, 1.671.

**Why this example?** The same four numbers give two answers, and only the way of sharing has changed.

### Brute force

Collect the numbers of each group in a list and go over them three times. With 6 million numbers and four values of `G` that is more than 70 million Python steps.

### Optimal

The numbers of neighbouring channels lie next to each other in memory. So `reshape(N, G, -1)` puts one group in each row without moving anything. Take the mean and the variance over the last axis, keep that axis, level, and go back to `(N, C, H, W)`. Then the gains, with shape `(C, 1, 1)`, meet the channel axis.

## Writing The Solution

Read the input, call `level_groups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q N C H W), all inside NumPy and the extra space is O(N C H W).

Common mistake: Splitting `C` into `(C // G, G)`. The shapes fit, but a group is then made of every `G`-th channel.

**Choose who shares the mean, give those numbers an axis of their own, and the rest is one average.**
