## Problem

**Repair a program that should spoil every photo of a batch to its own day in one step.**

```text
Input       Output
1           1.400000 0.400000 -0.600000
2 1 1 3 2   1.321780 0.435890 0.464110
0.81 0.36
2 1
1 2 -1
0.5 0 1
1 -1 0
2 1 -1
```

Photo 1 uses the share 0.36 of day 2, so its weights are 0.6 and 0.8. Photo 2 uses 0.81 of day 1.

## Understand The Problem

- `days` counts from 1 and `share` from 0, so the starter's `days - 1` was right.
- One photo has one day, the same for all its channels and pixels.
- The squares of the two weights add up to 1.

> **Note:** Noise of variance 1 times that square root has a variance of exactly 1 minus the share. That is why the noise needs a root too.

## Coming Up With The Solution

### Example 1: a square batch that hides the fault

Two photos of one row and two columns, shares 1 and 0, clean values 5 and noise 1. The right answer is a row of 5s and a row of 1s. The broken program gives 5 and 1 in both rows: each column got a photo's weight.

**Why this example?** Shares of 1 and 0 make the wrong axis visible at once.

### Brute force

Loops that take one photo's day at a time are right, but slow when a real batch has millions of numbers.

### Optimal

NumPy lines shapes up from the right, so `(N,)` meets the columns. The shape `(N, 1, 1, 1)` meets the photos and is stretched over the rest. Then both weights get their square root.

## Writing The Solution

Read the input, call `spoil_batch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N C H W) and the extra space is O(N C H W).

Common mistake: Testing only with a batch of one. The shape fault cannot show there.

**Give a per-photo number a per-photo shape before you multiply.**
