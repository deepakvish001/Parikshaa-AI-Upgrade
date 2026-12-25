## Problem

**Choose at most `k` pending deals to confirm so that as many rivals as possible rank above you.**

```text
Input          Output
3 3 100 3      4
2 50 2 20 60
1 10 2 5 5
3 90 0
```

One rival is already above. The other two need 1 and 2 confirmations, and 3 are allowed, so both pass and the rank is 4.

## Understand The Problem

- A rival is above you with more deals, or equal deals and a smaller penalty.
- To save penalty, a rival uses its smallest pending numbers.
- Extra deals beyond what a rival needs are wasted.

> **Note:** Each rival pushed up adds exactly 1 to your rank, whatever it costs.

## Coming Up With The Solution

### Example 1: a tie on penalty

You have 2 deals and penalty 30. A rival has 1 deal, penalty 25 and pending numbers 9 and 4. One deal gives 2 deals with penalty 29, which is above you, so its need is 1. With penalty 26 the same deal would give 30, a tie, and it would need both.

**Why this example?** It shows when the second deal is needed.

### Brute force

A knapsack over `k` for all rivals costs m · k, up to 2 · 10^9 steps.

### Optimal

For each rival, first it must reach `s` deals, taking `x = s - solved` of its smallest numbers. If it then has exactly `s` deals and its penalty is not below `p`, it needs one more. If it has too few pending deals, it can never pass. All rivals that pass add the same 1 to the rank, so to get the most of them within `k`, take the smallest needs first.

## Writing The Solution

Read the input, call `worstRank`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:worst-rank-behind-frozen-board-run]]

The time complexity is O((m + P) log(m + P)), P is the number of pending deals and the extra space is O(m + P).

Common mistake: asking for `s - solved + 1` deals always. Equal deals with a smaller penalty are already enough.

**When every goal is worth the same, pay the cheapest goals first.**
