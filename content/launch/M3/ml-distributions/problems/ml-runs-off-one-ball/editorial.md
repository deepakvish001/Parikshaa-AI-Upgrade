## Problem

**Find the long-run average of the runs off one ball and the average squared distance from it.**

```text
Input             Output
1                 1.700000 4.210000
4
0 1 4 6
0.4 0.3 0.2 0.1
```

The values 1, 4 and 6 add 0.3, 0.8 and 0.6 to the mean, which is 1.7. The value 6 is rare, but it is far away, so it brings the largest part of the variance 4.21.

## Understand The Problem

- `chance[i]` belongs to `runs[i]`: the two arrays are read side by side.
- The chances add up to 1, so a weighted sum is already an average.
- A chance may be 0; that value then changes nothing.

> **Note:** The variance is in squared runs. Its square root, the standard deviation, is in runs again.

## Coming Up With The Solution

### Example 1: a ball that is a wicket or not

Let 1 mean a wicket, with chance 0.3, and 0 mean no wicket, with chance 0.7. The mean is 0.3. The squared distances are 0.49 and 0.09, so the variance is 0.3 x 0.49 + 0.7 x 0.09 = 0.21, which is 0.3 x 0.7.

**Why this example?** For a table of only 0 and 1 the mean is p and the variance is p(1 - p). You will meet this pair again and again.

### Brute force

One loop adds value times chance, and a second loop adds the squared distances. This is already fast enough; NumPy only makes it shorter.

### Optimal

`chance * runs` multiplies place by place, and its sum is the mean. Take the mean away from all runs at once, square, multiply by the chances and sum again.

## Writing The Solution

Read the input, call `runs_mean_and_variance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Calling `np.mean(runs)`. It gives every value the same weight, as if a six were as common as a dot ball.

**Weigh each value by its chance, first for the mean, then for the squared distance.**
