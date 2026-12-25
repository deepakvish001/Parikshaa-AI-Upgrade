## Problem

**Find the smallest starting health that keeps the hero alive and ends at `goal` or more.**

```text
Input         Output
5 4           8
-3 2 -6 4 1
```

The sums after the rooms are -3, -1, -7, -3 and -2. Only the worst one, -7, matters for staying alive, so the start is at least 8.

## Understand The Problem

- The health after room `i` is the start plus the first `i` changes.
- Two demands exist: stay at 1 or more always, and be at `goal` or more at the end.
- The answer is never below 1.

> **Note:** The sums can reach about `8 · 10^13`, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: a game where the goal decides

Take `goal` = 20 and changes 4, -6, 9. The running sums are 4, -2, 7. Staying alive needs 1 - (-2) = 3. Reaching the goal needs 20 - 7 = 13. The answer is 13.

**Why this example?** Here the dip is small and the final demand is the larger one, so both must be checked.

### Brute force

Try each starting health 1, 2, 3, ... and play the whole game. The answer can be near `10^14`, so this never ends.

### Optimal

If the start is `s`, the health after room `i` is `s` plus the running sum. It stays at 1 or more everywhere exactly when `s ≥ 1 - lowest`, where lowest is the smallest running sum, or 0 if no sum is negative. The end needs `s ≥ goal - total`. Both must hold, so take the larger one. With lowest starting at 0, the first demand is already at least 1.

## Writing The Solution

Read the input, call `startHealth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:game-hero-starting-health-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: checking only the total, or only the dip.

**A condition that must hold at every step depends only on the worst step.**
