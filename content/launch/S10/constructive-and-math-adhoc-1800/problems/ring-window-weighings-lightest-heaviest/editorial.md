## Problem

**Rebuild the crate weights from all sums of `k` neighbours, with the lightest possible heaviest crate.**

```text
Input         Output
6 2           4
4 5 5 6 7 5   2 2 3 2 4 3
```

For `6 2` and totals 4 5 5 6 7 5, the weights 2 2 3 2 4 3 give every total, and 4 cannot be lowered.

## Understand The Problem

- Group `i` wraps round the ring.
- Weights are whole numbers, never negative.
- Many different rings can have the same totals.

> **Note:** If `k = n`, all totals are equal and any split of that total fits.

## Coming Up With The Solution

### Example 1: four crates in pairs

Take k = 2 and totals 5 7 5 3. Neighbouring differences give a2 - a0 = 2 and a3 - a1 = -2. So a2 = a0 + 2 and a1 = a3 + 2, two cycles. Group 0 says a0 + a1 = 5, so a0 + a3 = 3. Splitting 3 as a0 = 1, a3 = 2 gives 1, 4, 3, 2; a0 = 2, a3 = 1 gives 2, 3, 4, 1. Both have heaviest 4.

**Why this example?** It shows the two cycles and the one equation that ties their shifts together.

### Brute force

Search all weight lists under each ceiling. That is exponential and works only for a handful of crates.

### Optimal

Neighbouring groups share all but two crates, so `a[i+k] = a[i] + b[i+1] - b[i]`. Following steps of `k` gives `g = gcd(n, k)` cycles; a cycle must return to its start with no change. Give crate `start` of each cycle the unknown shift. It must be at least `low` to keep the cycle non-negative. Group 0 holds each cycle `k/g` times, which fixes the sum of the shifts. A ceiling `T` allows shift up to `T - high`, so `T` is the larger of the biggest `low + high` and the rounded up average of the needed sum plus all `high`.

## Writing The Solution

Read the input, call `rebuildRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-window-weighings-lightest-run]]

The time complexity is O(n + log n) and the extra space is O(n).

Common mistake: forgetting that each cycle appears `k/g` times inside one group.

**Differences of windows leave cycles; windows themselves fix the total.**
