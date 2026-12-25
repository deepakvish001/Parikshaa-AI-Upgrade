## Problem

**For each tractor find the smallest whole cut of its hourly rate that lets it be cheapest for some length.**

```text
Input   Output
5 10    0 0 0 4 -1
0 8
20 3
40 1
35 5
100 4
```

Three tractors already win somewhere. The fourth needs a cut of 4, and the fifth costs too much even with free hours.

## Understand The Problem

- Only one owner changes his rate at a time.
- A tie counts as winning.
- Lengths are whole hours from 1 to H.

> **Note:** H can be a billion, so trying lengths one by one is impossible.

## Coming Up With The Solution

### Example 1: one tangent

The cheapest cost is `min(6h, 20 + h)` and a tractor has fee 12 and rate 5. At `h = 4` the envelope is 24, so the slope is `(24 - 12) / 4 = 3`. At `h = 10` it is `(30 - 12) / 10 = 1.8`. The best is 3 at `h = 4`, so the cut is 2.

**Why this example?** The best length is the corner of the envelope, not an end.

### Brute force

Try every cut and every length for every tractor. With a billion lengths it never ends.

### Optimal

Let `E(h)` be the envelope. The cut is `d` when `E(h) ≥ fee + (rate - d) * h` for some `h`, so `rate - d` is the floor of the largest `(E(h) - fee) / h`. Keep for each piece its first whole hour. On a piece `f + r*h` the ratio is `r + (f - fee) / h`, which grows when `f < fee` and falls when `f > fee`. The `f` of the pieces increase from left to right. So binary search the first piece with `f ≥ fee` and test its first hour and the hour just before it. If the cut is more than `rate`, print `-1`.

## Writing The Solution

Read the input, call `rateCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-rate-cut-to-win-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dividing negative numbers in C++ or C and taking the result as the floor.

**The best ratio from a point to a concave graph is a tangent, and a tangent is a binary search.**
