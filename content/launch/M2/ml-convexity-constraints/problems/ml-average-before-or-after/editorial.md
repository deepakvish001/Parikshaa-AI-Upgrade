## Problem

**For every row, find how much more you get when a curve is applied before the average and not after it, for three curves.**

```text
Input       Output
1           1.000000000 0.433780830 0.143841036
2 2         0.000000000 0.000000000 0.000000000
1 1
1.00 3.00
2.00 2.00
```

The values 1 and 3 have the mean 2. Their squares have the mean 5, while the square of the mean is 4, so the first gap is 1.

## Understand The Problem

- No gap is ever below 0; it is 0 only when a single value can happen.
- The first gap is the variance, divided by the total weight.
- The second gap is a difference of logs, so it stays small enough to store.

> **Note:** The third gap is the log of the ordinary mean divided by the geometric mean, a common measure of how uneven a row is.

## Coming Up With The Solution

### Example 1: a rare large value

Values 2 and 6 with the weights 3 and 1. The mean is 3. The distances are -1 and 3, so the first gap is (3·1 + 1·9) / 4 = 3. The third is log 3 - (3·log 2 + log 6) / 4 = 0.131.

**Why this example?** It shows that the weights enter the mean and the gap as well.

### Brute force

Type in the definitions. With ordinary floats $e^{1000}$ is infinite, and two squares near $10^{12}$ keep only about four decimals. Numbers of 60 digits repair both, but slowly.

### Optimal

Remove the values that never happen. Subtract the mean from each row: the square gap is the mean of the squared distances. For the exponential, subtract the largest distance too, so every power is at most 0 and one of them is exactly 0; add it back after the log. For the third gap, take logs of the mean divided by the values.

## Writing The Solution

Read the input, call `order_gaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n d).

Common mistake: Shifting by the largest value of the row although its weight is 0. All real terms then turn into 0, and the log gives minus infinity.

**Work with distances from the middle, not with the difference of two giants.**
