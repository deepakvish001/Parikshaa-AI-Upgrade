## Problem

**Find how loud all blocks may be so that the stream ends with a wanted variance, and check a common rule.**

```text
Input     Output
1         1.414213562 0.000000000 -1.000000000
2 3 1     0.352182518
1 1
4 1 0.5
```

Two blocks of gain 1 must take 1 to 4, so each must double the variance. That needs a = 1, and with two blocks c = √2.

## Understand The Problem

- The answer is `c`, not the multiplier: divide by the root of `N` to get the multiplier.
- The stream can only grow, so a target under `v0` gives `-1`.
- The logarithm has base 10 and includes `v0`.

> **Note:** The rule keeps the final variance bounded however deep the network is. With gains near 1 it ends near 2.72 times the start.

## Coming Up With The Solution

### Example 1: two unequal blocks

Take v0 = 1, gains 2 and 6, target 21. With s = a² the growth is (1 + 2s)(1 + 6s). At s = 0.5 it is 2 · 4 = 8, too small. At s = 2 it is 5 · 13 = 65, too large. At s = 1 it is 3 · 7 = 21. So a = 1 and c = √2.

**Why this example?** The average gain 4 would give (1 + 4)² = 25 at the same place, not 21.

### Brute force

Search each target on its own with a loop over the blocks. With 20 targets and 100,000 blocks that is hundreds of millions of logarithms.

### Optimal

Parts that do not correlate add their variances, so block i multiplies the variance by 1 + s·g, where s = a². There is no closed form for unequal gains, but the sum of the logs rises with s. The sum is at most s times the sum of the gains, which gives a low bound. The loudest block alone gives a high bound. Halve between them on the log scale, with one array operation per try.

## Writing The Solution

Read the input, call `tune_branches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k · N · 45) and the extra space is O(N).

Common mistake: Adding a² times the sum of the gains to the start. Each block sees a stream that has already grown, so the factors multiply.

**Turn a long product into a sum of logs, and search where it can only rise.**
