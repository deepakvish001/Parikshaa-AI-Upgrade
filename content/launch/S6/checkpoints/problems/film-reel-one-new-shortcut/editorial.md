## Problem

**Pick at most one new road so that the film reel reaches cinema n as fast as possible.**

```text
Input   Output
4 3 4   9 2
1 2 5
2 3 5
3 4 5
1 3 8
4 2 4
1 4 9
2 4 4
```

The old roads take 15 minutes. Offer 2 joins 4 and 2: from 1 to 2 takes 5, then 4 more to reach cinema 4, so 9.

## Understand The Problem

- Roads and offers work in both directions.
- At most one offer is built.
- Offer 0 means nothing is built.

> **Note:** A shortest route never needs the new road twice, so it is used once, in one of its two directions.

## Coming Up With The Solution

### Example 1: an offer that skips a long road

Cinemas 1-2 take 4 and 2-3 take 10. An offer joins 1 and 3 with 9. The old time is 14 and the offer gives 9, so build offer 1.

**Why this example?** It shows the comparison with building nothing.

### Brute force

Add each offer in turn and search the whole map again. With 20000 offers this means 20000 searches.

### Optimal

A route that uses the new road goes from 1 to one end, crosses it, and goes from the other end to n. Both outer parts use only old roads. So run Dijkstra once from 1 and once from n. For offer `(a, b, w)` the best time is the smaller of `start[a] + w + stop[b]` and `start[b] + w + stop[a]`. Replace the best only when strictly smaller. Keep unreachable times as a very large number.

## Writing The Solution

Read the input, call `bestShortcut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:film-reel-one-new-shortcut-run]]

The time complexity is O((n + m) log n + k) and the extra space is O(n + m).

Common mistake: checking only one direction of the new road.

**For one extra edge, know the distances from both ends and test each edge in constant time.**
