## Problem

**Find the mean price of every code number over the batch and say which numbers are silent, stuck or working.**

```text
Input         Output
1             0.500000 2
2 3 0.1 0.1   0.000000 0
1 0 2         2.000000 1
-1 0 2
0 0 0
0 0 0
```

Number 3 has the highest price, yet it tells nothing: its mean is 2 for both photos.

## Understand The Problem

- A price and a state belong to a code number, not to a photo.
- Being silent is checked first; only then the movement of the means.
- A value equal to a line is not less than it.

> **Note:** Silent numbers are the fault known as posterior collapse. The decoder has learned to work without them.

## Coming Up With The Solution

### Example 1: one code number, two photos

The means are 1 and 3, both log variances are 0. The prices are 0.5 and 4.5, with mean 2.5. The mean of the means is 2, so their variance is (1 + 1) / 2 = 1. With both lines at 0.1 the number is working.

**Why this example?** The price and the movement are two different facts, and here both are above their lines.

### Brute force

Loop over the code numbers and the photos, add up the prices, and find the variance from its definition. That is `n * k` slow steps in plain Python.

### Optimal

The mean of the log ratio is half of (mean squared + variance - 1 - log variance). Limit the log variance to the range from -20 to 10, then take the exponential, so nothing overflows. Averages along axis 0 give one price for each code number, `mu.var(axis=0)` gives the movement, and two comparisons give the state.

## Writing The Solution

Read the input, call `listen_to_code`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * k) and the extra space is O(n * k).

Common mistake: Putting the standard deviation in the place of the variance. Both are 1 for the standard curve, so the error is invisible exactly where people test it.

**A number that costs nothing says nothing, and one that costs may still say nothing.**
