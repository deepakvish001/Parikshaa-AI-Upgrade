## Problem

**Order the installations so that the sum of rate times start day over all contracts is smallest.**

```text
Input   Output
3 3     60
4 3 1
4 100
5 011
1 101
```

Contract 2 is worth the most and needs kinds 2 and 3, which take 4 days together, so they go first.

## Understand The Problem

- A contract pays for every day until its last needed kind is installed.
- The day a set of kinds is finished is the sum of their durations, whatever the order.
- With `n ≤ 17` there are at most 131072 sets.

> **Note:** The loss can be counted step by step: each day of work costs the total rate of all contracts that are not complete.

## Coming Up With The Solution

### Example 1: two kinds, three contracts

Days 2 and 3. Contracts: 6 needs kind 1, 1 needs kind 2, 10 needs both. Kind 1 first costs 2 · 17 = 34, then 3 · 11 = 33, total 67. Kind 2 first costs 3 · 17 = 51, then 2 · 16 = 32, total 83. So kind 1 first.

**Why this example?** It shows the cost of a step: the duration times the rate still waiting.

### Brute force

Try all `n!` orders. For 17 kinds it is far too slow.

### Optimal

Let `ready[S]` be the total rate of contracts whose kinds all lie in `S`. Put each rate at its own set and run a sum over subsets, one bit at a time. Then `best[S + i] = best[S] + t[i] · (all − ready[S])`, because during the `t[i]` days every contract outside `ready[S]` is waiting; contracts finished by this step still wait until it ends. Take the minimum over `i`. The answer is `best` of all kinds.

## Writing The Solution

Read the input, call `minLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-equipment-to-install-fir-run]]

The time complexity is O(m · n + 2^n · n) and the extra space is O(2^n).

Common mistake: sorting kinds or contracts by a ratio; sharing of equipment breaks every such rule.

**When completion costs add up, charge each step with the total rate of what still waits.**
