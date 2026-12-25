## Problem

**Find the mean, the sample standard deviation, the p-th percentile and how many marks lie above it.**

```text
Input            Output
1                70.0000 15.8114 70.0000 2
5 50
50 70 60 90 80
```

Five marks have mean 70 and sample spread 15.8114; the 50th percentile is the middle mark 70, and 80 and 90 are above it.

## Understand The Problem

- The spread divides by `s - 1`.
- The cut-off need not be one of the marks.

> **Note:** a mark equal to the cut-off is not above it.

## Coming Up With The Solution

### Example 1: a cut between two marks

Take marks `2, 4, 9` and `p = 75`. The position is 2 × 0.75 = 1.5, halfway from 4 to 9, so the cut is 6.5. Only 9 is above. The mean is 5, the squares are 9, 1 and 16, and 26 / 2 = 13 has root 3.6056.

**Why this example?** the position is not a whole number, so rules that pick a mark would differ.

### Brute force

Add the marks, loop again for the squared distances, sort and interpolate by hand, then count. Sorting makes it O(s log s), which is fine, but it is many lines in which to slip.

### Optimal

`marks.mean()` and `marks.std(ddof=1)` give the first two numbers; `ddof` is how much is taken off the divisor. `np.percentile(marks, p)` sorts and interpolates exactly as the statement says. `marks > cut` is a boolean array, and its sum is the count.

## Writing The Solution

Read the input, call `report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s log s) and the extra space is O(s).

Common mistake: calling `std()` with no argument, which divides by `s` and is always a little too small.

**Know the defaults: NumPy's `std` is the population one.**
