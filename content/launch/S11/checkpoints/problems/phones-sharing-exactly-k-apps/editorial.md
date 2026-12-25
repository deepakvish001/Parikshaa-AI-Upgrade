## Problem

**For every phone, count the other phones with exactly k common apps.**

```text
Input   Output
3 2 1   2 1 1
3 1 2
```

The full list shares one app with each single app list, and the two single lists share none.

## Understand The Problem

- Common apps are the bits of the AND of the two numbers.
- Exactly `k`, so a phone with more common apps is not a match.
- Equal lists are still different phones.

> **Note:** Comparing all pairs is impossible, but there are only 2^18 different sets.

## Coming Up With The Solution

### Example 1: three phones and k = 1

Take one list with apps 0 and 1 and a partner with the same two apps. Sets of size 1 inside both: 2. Sets of size 2: 1. With `k = 1` the weights are +1 for size 1 and -2 for size 2, so the total is 2 - 2 = 0. The pair shares two apps and is correctly ignored.

**Why this example?** It shows how the signed weights cancel a pair that shares too much.

### Brute force

Test every pair. With 10^5 phones that is ten billion checks.

### Optimal

Superset sums give, for every set `T`, the number of phones containing `T`. For a fixed phone, adding this over the subsets `T` of its list with `|T| = k` counts a partner with `s` common apps `C(s, k)` times. Binomial inversion fixes this: with the weight `(-1)^(|T|-k) · C(|T|, k)` over all sizes, a partner contributes 1 if `s = k` and 0 otherwise. One subset-sum pass over the weighted table answers every list at once. Subtract 1 when the phone's own list has exactly `k` apps.

## Writing The Solution

Read the input, call `sharedExactly`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phones-sharing-exactly-k-apps-run]]

The time complexity is O(m · 2^m + n) and the extra space is O(2^m + n).

Common mistake: forgetting the signs or the larger sizes, which counts partners many times.

**Count "at least this set" first, then invert with signed binomial numbers to get an exact size.**
