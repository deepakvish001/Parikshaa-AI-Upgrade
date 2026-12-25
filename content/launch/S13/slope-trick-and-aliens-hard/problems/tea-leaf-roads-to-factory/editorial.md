## Problem

**Send leaves up a tree of roads with tolls, minimums and maximums so that the profit is the largest.**

```text
Input       Output
5           33
2 3 4 3 2
5 9 1 8 4
1 1 0 4
1 2 2 5
2 1 0 9
2 2 1 3
```

One kg from place 5 and three from place 2 fill road 2. Two kg of place 3 are forced at a loss. The profit is 33.

## Understand The Problem

- A road counts all leaves that pass it, also those from far places.
- The profit may be negative because of minimums.
- Print `IMPOSSIBLE` when some road cannot stay inside its limits.

> **Note:** `parent[i] < i`, so going from `n` down to 2 meets all branches before the road they join.

## Coming Up With The Solution

### Example 1: a loss that is needed later

Place 3 has 4 kg of price 1. Its road to place 2 has toll 5 and no minimum. The road from 2 to the factory needs 3 kg and has toll 0. Each kg brings 1 - 5 = -4, so the best profit is -12.

**Why this example?** At road 3 the leaves look useless. Only the next road forces them, so a loss must not be thrown away early.

### Brute force

For every road a table over the exact kg, up to 30 million entries, joined by trying all splits.

### Optimal

The best profit for exactly `x` kg is concave: every further kg brings no more than the one before. So keep only the gains. A toll lowers all of them, which one lazy number does. Above the maximum drop the smallest gains. Below the minimum move the largest gains into a locked sum. Locked kilos still pay later tolls and still take room. Join branches from small to large, and at the factory add every free gain above 0.

## Writing The Solution

Read the input, call `leafProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-leaf-roads-to-factory-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: forgetting that locked kilos fill up the next road and pay its toll.

**A concave function is its list of slopes, and limits only cut that list at its ends.**
