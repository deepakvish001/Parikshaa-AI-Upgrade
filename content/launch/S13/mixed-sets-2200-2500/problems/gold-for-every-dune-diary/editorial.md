## Problem

**Sum the gold of all walks of `n` steps from 0 to `d`, where the gold depends on how many different dunes the walk visits.**

```text
Input        Output
4 0          46
5 3 10 1 1
```

Of the 6 walks that return after 4 nights, 2 visit two dunes and 4 visit three. That gives 2·3 + 4·10 = 46.

## Understand The Problem

- A walk visits dunes side by side, so the number of different dunes is the eastmost minus the westmost plus one.
- The order of the steps matters: two walks may visit the same dunes and still be two diaries.
- If `d` is too far or has the wrong parity, there is no diary.

> **Note:** West and east are mirror images, so use the absolute value of `d`.

## Coming Up With The Solution

### Example 1: a window of two dunes

Take 3 nights and d = 1 with a window of 2 dunes. Only the walk 0 1 0 1 stays inside, and only when the start is the west dune. So the window count is 1. For 3 dunes the count is 4: the narrow walk fits in two places, and each of the two wide walks in one.

**Why this example?** It shows how a narrow walk is counted again in wider windows.

### Brute force

Keep the place, the westmost and the eastmost dune. This has about n^3 states, hopeless for 100000 nights.

### Optimal

Let `I(k)` be the walks that stay in a window of `k` dunes, added over all places of the window. By reflection at both walls, again and again, each end point repeats with period `k + 1`. The direct ends give one binomial for each period, the mirrored ends a block of neighbouring binomials, which prefix sums give in O(1). All `k` together need about n/1 + n/2 + ... = n log n steps. A walk with `r` dunes is counted `k - r + 1` times in `I(k)`. So the walks with exactly `k` dunes are `I(k) - 2·I(k-1) + I(k-2)`.

## Writing The Solution

Read the input, call `diaryGold`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gold-for-every-dune-diary-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: mirroring each wall only once. With two walls the images continue in both directions.

**Count "fits in a window" first; the second difference turns it into "exactly".**
