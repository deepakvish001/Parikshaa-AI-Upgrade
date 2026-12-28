## Problem

**Say how far the mean of the timed deliveries is from the claim, and how often luck alone would go that far.**

```text
Input                        Output
2                            2.000000000 0.045500264
9 29 6                       -1.000000000 0.317310508
31 40 28 35 33 30 37 29 34
4 30 5
26 29 27 28
```

The mean 33 is 4 minutes above 29. With 9 deliveries one step is 2 minutes, so z is 2 and both tails beyond 2 hold 4.55 percent.

## Understand The Problem

- `z` has no unit: it counts steps of the mean's own spread.
- `p` near 1 means the data fit the claim well; `p` near 0 means they do not.
- A small `p` does not say how big or how important the gap is.

> **Note:** The p-value starts from "the claim is true". It is not the chance that the claim is true.

## Coming Up With The Solution

### Example 1: a tiffin service

The claim is 40, sigma is 8, and four times are 50, 46, 44, 52. Their mean is 48. One step is 8 / 2 = 4, so z = 8 / 4 = 2. The same mean from 16 deliveries would give a step of 2 and z = 4.

**Why this example?** The gap stayed at 8 minutes and only the number of deliveries changed, so you see why the root of n matters.

### Brute force

Add up the distances from the claim one by one and divide by the spread of that total. It is the same number and also takes one pass; only the plain loop is slower than NumPy.

### Optimal

The spread of a mean shrinks with the root of n, because high and low times cancel each other. So divide the gap by sigma over root n. Then take the size of z, since a mean far below the claim is as strange as one far above, and read both tails with one call.

## Writing The Solution

Read the input, call `off_claim`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Dividing by sigma alone. That judges a mean of 400 deliveries as if it were a single one, and hides a real delay.

**First ask how much the mean moves by luck, and only then call a gap big.**
