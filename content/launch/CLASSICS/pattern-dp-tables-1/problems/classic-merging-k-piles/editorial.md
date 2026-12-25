## Problem

**Find the least cost to pour a row of sacks into one, `k` neighbours at a time.**

```text
Input   Output
3 2     12
4 1 3
```

With `k = 2` the row `4 1 3` is cheapest as 1 with 3 first: 4 + 8 = 12.

## Understand The Problem

- `k` sacks in one move must be next to each other.
- The cost of a move is the total kilos in those `k` sacks.
- If one sack cannot be reached, print `-1`.

> **Note:** Each move lowers the number of sacks by `k - 1`, so one sack is possible only when `(n - 1) % (k - 1) == 0`.

## Coming Up With The Solution

### Example 1: two heavy ends

Take `5 1 1 5` with `k = 2`. Pour 1 and 1 (cost 2), then 5 and 2 (cost 7), then 7 and 5 (cost 12). The total is 21. Pouring 5 and 1 at both ends costs 6 + 6 + 12 = 24.

**Why this example?** The best plan joins the light middle first and lets each heavy sack wait.

### Brute force

Try every group of `k` neighbours as the next move, again and again. With 200 sacks and `k = 2` that is 199 factorial orders.

### Optimal

Every final sack covers one stretch. Let `dp[i][j]` be the least cost to shrink the stretch `i..j` as far as it can go. Cut it into a left part that becomes one sack, so its length is `1`, `k`, `2k - 1`, and so on, and the rest. Add `dp` of both. If the whole stretch can become one sack, add its kilos, found with running totals.

## Writing The Solution

Read the input, call `leastCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-merging-k-piles-run]]

The time complexity is O(n^3 / k) and the extra space is O(n^2).

Common mistake: taking the cheapest group first. It passes small examples and loses on many others.

**Cut where the left part can become one pile, and pay the stretch sum only when the pieces really join.**
