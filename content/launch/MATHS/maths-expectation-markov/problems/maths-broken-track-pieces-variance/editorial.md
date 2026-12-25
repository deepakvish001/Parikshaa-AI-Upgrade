## Problem

**Find the variance of the number of open pieces of the tree, modulo a prime.**

```text
Input                Output
5                    748683265
100 100 50 100 100
1 2 3 4
```

Only station 3 is uncertain, so X is 1 or 2 with equal chance, and the variance is 1/4.

## Understand The Problem

- `p[i]` is the chance in percent that station `i` is open.
- A track works only when both of its ends are open.
- X counts groups of open stations, not stations.

> **Note:** Fractions are printed as one number modulo 998244353. Divide by 100 by multiplying with the inverse of 100.

## Coming Up With The Solution

### Example 1: two stations on one track

Both are open with chance 1/2. X is 0 only if both close, chance 1/4, else 1. So E[X] = 3/4 and E[X^2] = 3/4. The variance is 3/4 - 9/16 = 3/16. Our formula: two stations give 1/4 + 1/4, the track gives 3/16, the station-track links give -2 · 1/4, total 3/16.

**Why this example?** It is small enough to check every outcome by hand, and all three kinds of terms except the track pair appear.

### Brute force

Try all 2^n sets of open stations and average X and X^2. With 80000 stations that can never finish.

### Optimal

A forest has (vertices - edges) pieces, so X = sum of V(i) minus sum of T(e), where V is 1 for an open station and T(e) = V(u)V(v). Variance of a sum is the sum of covariances of all ordered pairs. Things with no common station are independent, so they give 0. What is left: each station with itself, each track with itself, each station with its own tracks, and pairs of tracks meeting at a station v. The last one equals pv(1-pv) pu pw, and summing pu pw over different ends is (sum)^2 minus sum of squares. So every station is handled in one step.

## Writing The Solution

Read the input, call `pieceVariance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-broken-track-pieces-vari-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding only the separate variances. That is right for independent things, and tracks sharing a station are not.

**Variance of a count = covariances of the pairs that really depend on each other.**
