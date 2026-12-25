## Problem

**Order the checks so that the weighted time the panels stay open is smallest.**

```text
Input     Output
3 3       26
2 1 2
5 2 1 3
1 1 1
2 1 1
```

In the order 1, 3, 2 the shared panel is open during checks 1 and 3 only, for 4 minutes, and check 2 comes after it is closed.

## Understand The Problem

- A panel is open from the start of its first check to the end of its last check.
- The cost is added minute by minute, so it can be counted check by check.
- Several panels may need the same set of checks.

> **Note:** While check j runs, the panels that are open depend only on which checks came before, not on their order.

## Coming Up With The Solution

### Example 1: two checks and a lonely third

Take 1 minute each, one panel of weight 9 for checks 1 and 3, and one of weight 1 for check 2. The order 1, 2, 3 costs 9·3 + 1 = 28. The order 1, 3, 2 costs 9·2 + 1 = 19.

**Why this example?** It shows that the order matters only through what stays open in between.

### Brute force

Try all orders. With 18 checks that is about 6 · 10^15 orders.

### Optimal

Let dp[S] be the smallest cost of the minutes spent on the set S done first. Adding check j after S, a panel is closed only if all its checks lie in S or all lie outside S and j. With inside[X] = total weight of panels whose checks are a subset of X, the open weight is total - inside[S] - inside[all - S - j]. Sum over subsets builds inside in O(2^n n).

## Writing The Solution

Read the input, call `openCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hangar-access-panels-stay-open-run]]

The time complexity is O(2^n · n + m · n) and the extra space is O(2^n).

Common mistake: charging only the panels that check j needs. A panel stays open through checks that do not need it.

**If the price of a step depends only on the set already done, use a DP over sets.**
