## Problem

**Find the least total toll from town 1 to every town.**

```text
Input   Output
5 4     0 5 2 9 -1
1 2 7
1 3 2
3 2 3
2 4 4
```

Town 3 costs 2. Through it town 2 costs 2 + 3 = 5, better than 7. Town 4 is then 9, and town 5 is cut off.

## Understand The Problem

- Every highway works in both directions.
- The toll of a route is the sum of the tolls of its highways.
- A town with no route prints `-1`.

> **Note:** There can be two highways between the same towns. The cheaper one simply wins.

## Coming Up With The Solution

### Example 1: a cheaper detour

Take 3 towns with highways 1-2 for 10, 1-3 for 4 and 3-2 for 1. Town 2 is first marked 10 and town 3 is marked 4. Town 3 is taken next, and it lowers town 2 to 5. Later the old pair (10, town 2) comes out of the heap and is thrown away.

**Why this example?** It shows both an improvement and an out of date pair, the two things the code must handle.

### Brute force

Look at all highways again and again until no toll improves. In a long line of 20000 towns this can take 20000 rounds, about 400 million checks.

### Optimal

The unsettled town with the smallest known toll can never get cheaper, because all tolls are positive. A min-heap gives that town quickly. For each neighbour, compare the new toll with the old one, and push the neighbour only when it improves. A pair whose toll is larger than the stored one is stale, so skip it.

## Writing The Solution

Read the input, call `leastTolls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:truck-least-toll-every-town-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: fixing a town's toll when it is first seen. A later route can be cheaper.

**Settle the cheapest town first, and never trust an old heap entry.**
