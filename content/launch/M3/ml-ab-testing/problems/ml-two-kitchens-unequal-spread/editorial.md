## Problem

**For every metric, measure the gap between two kitchens in steps of its own error, and say how much data that error rests on.**

```text
Input   Output
2       -3.221549065 0.774596669
3 4 2   2.631005766 3.000000000
20 5    0.000000000
24 5    0.000000000
28 5
30 1
31 3
33 5
34 7
2 2 1
7
7
9
9
```

In metric 1 kitchen A has squared error 5.3333 and B 0.8333, so the gap of -8 is -3.22 steps. A brings most of the error with only 3 orders, so `df` is 2.63, close to A's 2.

## Understand The Problem

- One answer a column: rows are orders, columns are metrics.
- The sample variance divides by `n - 1`, because the mean came from the same data.
- `df` need not be a whole number.

> **Note:** `df` lies between the smaller of `n1 - 1`, `n2 - 1` and the full `n1 + n2 - 2`.

## Coming Up With The Solution

### Example 1: two tea stalls

Stall A: 2 and 6 minutes, mean 4, variance 8, squared error 4. Stall B: 1, 1, 4, mean 2, variance 3, squared error 1. So t = 2 / root 5 = 0.894 and df = 25 / (16 / 1 + 1 / 2) = 1.515.

**Why this example?** A has fewer values and more spread, so you see `df` fall almost to A's single free value.

### Brute force

Take the metrics one at a time and loop over all orders. With 100,000 numbers this is about 100,000 plain steps for each pass; the answer is right, but the code repeats what NumPy does in one call.

### Optimal

Means and variances along axis 0 give one number a metric. Divide each variance by its own group size; these two arrays give both formulas for all metrics together. Mark the constant columns with largest equal to smallest, put a harmless 1 in their denominators, and write 0 at the end.

## Writing The Solution

Read the input, call `gap_per_metric`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n1 + n2) k) and the extra space is O(k).

Common mistake: Pouring both kitchens into one variance. When the small group is the uneven one, the error comes out too small and luck looks like a real gap.

**Let each group bring its own error, and trust the sum only as far as its weakest part.**
