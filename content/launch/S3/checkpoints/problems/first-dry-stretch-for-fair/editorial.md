## Problem

**Find the first day from which k days in a row are dry.**

```text
Input     Output
1         4
7 3
SCRCSSR
```

The forecast is SCRCSSR with k = 3. The first two days are dry but rain breaks them. Days 4 to 6 are dry, so the answer is 4.

## Understand The Problem

- `S` and `C` are dry, only `R` is not.
- The days of the fair must be next to each other.
- The answer counts days from 1.

> **Note:** Only the length of the dry run that ends today is needed, not its letters.

## Coming Up With The Solution

### Example 1: a broken run followed by a long one

Take `k = 2` and the forecast RSRCC. The run is 0, 1, 0, 1, 2. It reaches 2 on day 5, so the fair starts on day 4.

**Why this example?** A single dry day in the middle shows that the reset really matters.

### Brute force

Try each start day and check its k letters. With n = 100000 and k = 50000 this can take 2.5 billion checks.

### Optimal

Walk once. On `R` set `run` to 0, else add 1. As soon as `run == k`, return the start of this run. If the walk ends first, return -1.

## Writing The Solution

Read the input, call `fairStart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-dry-stretch-for-fair-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: returning the day on which the run is completed, which is `k - 1` days too late.

**For "k in a row", keep one counter and reset it when the chain breaks.**
