## Problem

**Build a list of n weights from a to b that changes by exactly 1 each night and never leaves the band, or report that none exists.**

```text
Input           Output
5 60 62 58 65   60 61 62 63 62
```

From 60 to 62 needs two nights. Four nights are available, so two are spare and can be used as one trip to 63 and back.

## Understand The Problem

- `n` days have only `n - 1` nights between them.
- The weight must change every night, so resting is not allowed.
- Any valid register is accepted.

> **Note:** Each night flips the weight between odd and even, which fixes the parity of the whole walk.

## Coming Up With The Solution

### Example 1: a climb with one spare trip

Take 7 days from 50 to 52 with the band 49 to 52. The climb uses 2 of the 6 nights and writes 50, 51, 52. Four nights are left. The top of the band is 52, so step down to 51 and back, twice.

**Why this example?** The end weight sits on the edge of the band, so the spare trip has to go downwards.

### Brute force

Keep the set of weights reachable on each day and walk back from b. It is correct, but the sets can grow to about n values each, which is billions of entries.

### Optimal

Let `spare` be `n - 1 - |a - b|`. If it is negative the walk is too short, and if it is odd the parity is wrong. If it is positive while `lo` equals `hi`, no move is possible. In every other case walk straight from `a` to `b`, which stays inside the band. Then take a neighbour of `b` inside the band, preferably `b + 1`, and repeat the pair neighbour, `b` until the register is full.

## Writing The Solution

Read the input, call `weightLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-morning-weight-log-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: always stepping to `b + 1`, which breaks the band when `b` equals `hi`.

**Fix the parity first, then waste spare moves in pairs.**
