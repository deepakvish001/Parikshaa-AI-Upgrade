## Problem

**Turn every photo into `k` numbers and back, measure what was lost and count the numbers saved.**

```text
Input       Output
1           3.000000 1.000000 4.000000
2 3 1       1.000000 1.000000 2.000000
3 1 4       0.000000 3.000000
1 4 2       -2
1 1 2
1
0
1
0.5 0 0.5
```

Photo 1 lies exactly in the one direction the code can hold, so it returns unchanged; photo 2 differs in a direction the code cannot hold.

## Understand The Problem

- The first array is the photos after the round trip, not the codes.
- There is one error for each photo, a mean over its pixels.
- A negative saving means there are too few photos to pay for the decoder.

> **Note:** Because the middle is narrow, the pair must choose what to keep. This narrow middle is called the bottleneck.

## Coming Up With The Solution

### Example 1: a photo of two pixels

The photo is 5, 3 and the average is 1, 1. The difference is 4, 2. The encoder weights 0.5, 0.5 give the code 3. The decoder weights 1, 1 give 3, 3, and with the average 4, 4. The squared differences are 1 and 1, so the error is 1.

**Why this example?** The code keeps what both pixels share and loses how they differ, which is exactly what a narrow middle does.

### Brute force

Write both sums as loops over photos, code numbers and pixels. It is right, but each sum takes `n * d * k` slow steps in Python, about 2.5 million at the largest size.

### Optimal

Subtract `m` from every row at once, multiply by `E` to get all codes, multiply by `D` and add `m`. The mean of the squared differences along axis 1 gives one error a photo. The saving is `n * d` minus `n * k + k * d + d`.

## Writing The Solution

Read the input, call `squeeze_and_rebuild`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d * k) and the extra space is O(n * (d + k)).

Common mistake: Forgetting to add the average back. The rebuilt photo then has the right pattern at the wrong brightness.

**Squeeze, open, compare: the error tells what the few numbers could not hold.**
