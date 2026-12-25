## Problem

**Choose exactly k separate blocks of days with length from lo to hi, at least c apart, with the largest sum.**

```text
Input          Output
6 2 2 3 1      19
3 5 -2 4 6 1
```

In sample 1 the blocks `3 5` and `4 6 1` give 19 with one cold day between.

## Understand The Problem

- Exactly k firings are needed even when they lose gold.
- A firing shorter than lo or longer than hi is not allowed.
- The cold days are only needed between two firings.

> **Note:** If `k·lo + (k-1)·c` exceeds `n`, nothing fits.

## Coming Up With The Solution

### Example 1: A short week

Days `2 -9 5 5`, k is 2, lengths 1 to 2, c is 1. Day 1 and days 3 to 4 give 12.

**Why this example?** The single cold day is the bad day itself, so both good parts fit.

### Brute force

A table of days times firings has up to `2.5 · 10^9` entries at the limit.

### Optimal

Let `f(k)` be the best sum. Two plans with `k-1` and `k+1` firings can be cut and joined into two plans with `k` firings using the same starts and ends, so `f` is concave. Charge `p` per firing. One pass finds the best plan of any size, using a window maximum over possible start days, and among equal values keeps the most firings. A larger `p` gives fewer firings. Take the largest `p` that still uses at least `k`, and answer with the priced value plus `p·k`. The price may be negative.

## Writing The Solution

Read the input, call `bestFirings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:goldsmith-furnace-exact-firing-run]]

The time complexity is O(n log S), S the sum of |v| and the extra space is O(n).

Common mistake: Adding `p` times the count found instead of `p·k`.

**To fix a count, price it and search the price.**
