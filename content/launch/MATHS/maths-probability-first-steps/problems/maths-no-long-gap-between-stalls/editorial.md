## Problem

**Find the chance that the random stalls leave no gap longer than `M`, modulo 998244353.**

```text
Input   Output
3 2 1   748683265
```

In sample 1 each gap is too long with chance 1/4, no two can be at once, so the chance is 1/4.

## Understand The Problem

- `k − 1` stalls make `k` gaps whose lengths add to `L`.
- Stalls may stand at any point, so chances are ratios of lengths.
- `M` is the longest gap allowed.

> **Note:** The gaps depend on each other, so you cannot multiply the chance of one short gap `k` times.

## Coming Up With The Solution

### Example 1: a road of 5 with two stalls

`k = 3`, `L = 5`, `M = 2`. No long gap: 1. One long gap: 3 sets, each (3/5)^2 = 9/25. Two long gaps: 3 sets, each (1/5)^2 = 1/25. Three would need 6 metres, so 0. Total 1 − 27/25 + 3/25 = 1/25.

**Why this example?** Here the pairs really happen, so leaving them out gives a negative answer.

### Brute force

Count whole number splits of t·L for t = 1 to k and take the leading coefficient of that polynomial. It is exact, but far too slow for large values.

### Optimal

For a chosen set of `j` long gaps, cut `M` off each; the stalls must then fit on a road of length `L − jM`, so the chance is `((L − jM)/L)^(k−1)`. All sets of size `j` are alike, `C(k, j)` of them. Add with alternate signs while `jM < L`, updating `C(k, j)` with inverses built in one pass.

## Writing The Solution

Read the input, call `noLongGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-no-long-gap-between-stal-run]]

The time complexity is O(k + (L/M) · log k), at most k terms and the extra space is O(k).

Common mistake: keeping the term with `jM = L`, which gives a wrong value when `k = 1`.

**"All pieces short" is easiest as "not any piece long", with inclusion and exclusion.**
