## Problem

**Block every route from 1 to n so that the barricades and the k largest guard fees cost the least together.**

```text
Input     Output
4 4 1     14
1 2 4 9
1 3 3 8
2 4 6 2
3 4 5 3
```

Closing the roads into junction 4 costs 11 and one fee of 3, so 14. The cheapest barricades cost 7, but bring a fee of 9.

## Understand The Problem

- The bill depends on the whole set of closed roads, so a road has no price of its own.
- If at most `k` roads are closed, every fee counts.
- With no route the answer is `0`.

> **Note:** The answer may pass 32 bits.

## Coming Up With The Solution

### Example 1: fees 7, 5, 2 with k = 2

The real bill is 7 + 5 = 12. With x = 5 we bill 2 · 5 + (7 - 5) = 12. With x = 7 we get 14, and with x = 2 we get 4 + 5 + 3 = 12. With x = 0 we get 14. No x goes below 12.

**Why this example?** It shows that a wrong x only makes the bill larger, so we may take the minimum.

### Brute force

Every set of junctions on the stadium's side gives one cut, which is 2^98 sets.

### Optimal

The sum of the k largest fees is the minimum over x of `k · x` plus all parts above x. Now both choices are minimums, so their order can change. Fix x: a closed road costs `c + max(p - x, 0)`, and a minimum cut solves it. For one set of roads the bill is made of straight pieces that bend only at fees, so x = 0 and the fees are enough. Go from the largest x down. Capacities only grow, so the old flow stays valid and each step only adds to it.

## Writing The Solution

Read the input, call `cheapestNight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:only-the-largest-guard-fees-ar-run]]

The time complexity is O(m · F), F is the time to repair the flow after one change of x and the extra space is O(n + m).

Common mistake: searching for one valley over x. Each cut has one, but the minimum over many cuts has several.

**Turn "the k largest" into a minimum over a threshold, and every edge has its own price again.**
