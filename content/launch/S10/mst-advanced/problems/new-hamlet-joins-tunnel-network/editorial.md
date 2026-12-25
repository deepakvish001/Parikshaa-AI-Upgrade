## Problem

**For each independent offer, find the new cheapest network that includes the new hamlet.**

```text
Input           Output
5 4             21
1 2 4           122
2 3 9           9
3 4 2           25
3 5 7
2 1 5 4 3
1 5 100
3 1 1 4 1 5 1
2 2 3 2 8
```

The old network costs 22. Offer 1 adds 3 and 5 and closes the tunnel of cost 9. Offer 2 adds 100. Offer 3 adds three tunnels of cost 1 and closes 9 and 7. Offer 4 keeps only the cheaper of two tunnels to village 2.

## Understand The Problem

- The old tunnels form a tree.
- An offer with `k` tunnels can close at most `k - 1` old tunnels.
- The answer can pass 32 bits.

> **Note:** Offers are independent.

## Coming Up With The Solution

### Example 1: three offered villages with a meeting point

Take old tunnels 2-1 (9), 2-3 (1), 2-4 (1), and new tunnels of cost 2 to villages 1, 3 and 4. Village 2 is the branch point. Kruskal takes the two old tunnels of cost 1, then the new tunnels to 1 and to 3. All five places are now joined, so the 9 is closed. The total is 6.

**Why this example?** The meeting point matters: without it the shared part of two routes would be counted twice.

### Brute force

Run a spanning tree over all old tunnels plus the offer for every offer. That is 10000 runs over 15000 tunnels.

### Optimal

The new cheapest network only uses old tunnels and the offered ones. On a stretch of the old tree with no offered village and no branching, all tunnels stay except possibly the dearest, because closing any of them cuts the same link. So keep only the offered villages and their branch points, found as common ancestors of neighbours in depth first order. Give each edge of this small tree the path maximum from binary lifting. Kruskal on these edges and the offer tells which maxima survive: total = old sum - all maxima + new tree.

## Writing The Solution

Read the input, call `joinCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:new-hamlet-joins-tunnel-networ-run]]

The time complexity is O((n + K) log n), K is the sum of all k and the extra space is O(n log n).

Common mistake: comparing each new tunnel with just one other new tunnel, which may close the same old tunnel twice.

**Shrink the tree to the villages that matter, keeping only what could be removed.**
