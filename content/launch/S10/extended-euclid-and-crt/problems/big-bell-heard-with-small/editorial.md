## Problem

**Count the big strikes in a range that have a small strike at most w minutes away.**

```text
Input             Output
1                 3
4 1 6 2 1 12 32
```

The strikes at 13, 21 and 25 sit one minute from a small strike. The ones at 17 and 29 are three minutes away, so they do not count.

## Understand The Problem

- `a` and `b` are the remainders that fix when each bell strikes.
- `w` is the largest allowed gap, in both directions.
- Each big strike counts at most once.

> **Note:** `w` is tiny, but `R` is huge. That is the hint to loop over the gap, not over time.

## Coming Up With The Solution

### Example 1: periods 6 and 10

Take big strikes at 6i + 1, small strikes at 10j + 4 and w = 1. A gap e needs t = 1 mod 6 and t = 4 + e mod 10. Both periods are even, so 4 + e must be odd: e = -1 or e = 1. For e = -1, t = 3 mod 10 gives t = 13 mod 30. For e = 1, t = 5 mod 10 gives t = 25 mod 30. From 0 to 60 that is 13, 43, 25, 55: four strikes.

**Why this example?** One of the three gaps is impossible, which shows why the gcd test is needed.

### Brute force

Visit each big strike and look for a near small strike. With p = 1 and R near 10^15 that is far too many.

### Optimal

If `2w + 1 ≥ q`, every minute is near a small strike, so count all big strikes. Otherwise the gaps `-w..w` give different remainders of `q`, so their solutions never overlap. For each, check that `gcd(p, q)` divides the difference, solve for the first `t` with a modular inverse, and count the terms of step `lcm(p, q)` in the range.

## Writing The Solution

Read the input, call `heardTogether`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:big-bell-heard-with-small-run]]

The time complexity is O(w · log) per case and the extra space is O(1).

Common mistake: adding all gaps even when the window covers the whole small period, which counts a strike twice.

**When one side is only a little fuzzy, try each offset and solve exactly.**
