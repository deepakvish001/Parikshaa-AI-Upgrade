## Problem

**Make all belts equal in the fewest minutes, adding one bag to exactly `k` belts each minute.**

```text
Input     Output
4 2       3
2 3 5 4
```

With `2 3 5 4` and `k = 2`, the final count 5 needs 6 new bags, so 3 minutes. No belt needs more than 3.

## Understand The Problem

- After `M` minutes the total has grown by exactly `k·M`.
- A belt gets at most one bag a minute, so it can grow by at most `M`.
- If every belt needs at most `M` bags and the needs add up to `k·M`, the minutes can be arranged.

> **Note:** With `k = n` all belts grow together, so their differences never change.

## Coming Up With The Solution

### Example 1: the first target fails

Take 4, 4, 4, 4, 3 with `k = 3`. The sum is 19. The target 4 needs 1 bag, not a multiple of 3. The target 5 needs 6 bags, so 2 minutes, and no belt needs more than 2.

**Why this example?** It shows that the smallest possible count is not always usable.

### Brute force

Search all ways of choosing the belts minute by minute. Only very small belts can be done.

### Optimal

Let every belt end with `T`. Then `M = (n·T - S) / k` with `S` the sum. We need `T ≥ max`, `n·T ≡ S (mod k)` and `T - min ≤ M`. The last one becomes `T·(n - k) ≥ S - k·min`, a lower bound. With `g = gcd(n, k)`, the congruence has a solution only if `g` divides `S`, and then `T ≡ (S/g) · inverse(n/g) (mod k/g)`. Take the first such `T` above the bound.

## Writing The Solution

Read the input, call `minMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:level-the-belts-k-bags-a-minut-run]]

The time complexity is O(n + log k) and the extra space is O(1).

Common mistake: forgetting that a belt gets at most one bag a minute, or counting `T` up one by one.

**Fix the final value, then ask which two things make it reachable.**
