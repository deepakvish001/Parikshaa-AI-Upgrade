## Problem

**Find the cheapest set of rooms to fill so that the quickest time from room 1 to room n grows.**

```text
Input         Output
6 7           7
0 4 3 5 2 0
1 2 1
2 6 3
1 3 2
3 4 1
4 6 1
1 5 3
5 6 2
```

The quickest time is 4, along 1, 2, 6 and along 1, 3, 4, 6. Both must be stopped. Room 2 costs 4, and on the other walk room 3 is cheaper than room 4, so the answer is 7.

## Understand The Problem

- Only the quickest time before filling matters. A slower walk may stay open.
- Rooms have the costs; passages cannot be blocked.
- A passage directly from room 1 to room n that is itself quickest gives `-1`.

> **Note:** A walk that only becomes unusable is enough. You never need to cut room 1 from room n completely.

## Coming Up With The Solution

### Example 1: two quickest walks that share a room

Take quickest walks 1, 2, 4, 5 and 1, 3, 4, 5 with costs 9, 9 and 10 for rooms 2, 3 and 4. Filling 2 and 3 costs 18. Filling only room 4 stops both walks for 10.

**Why this example?** The cheapest single rooms are not the best choice here; one dearer shared room wins.

### Brute force

Try every set of rooms and run a shortest path again for each. With 500 rooms there are about 2^498 sets.

### Optimal

Run Dijkstra from room 1. A direction from u to v lies on a quickest walk exactly when `dist[u] + t = dist[v]`. The kept directions form a graph without cycles, and every walk from 1 to n in it is a quickest one. So we need the cheapest set of rooms that cuts all walks in this graph. Split each room into an in node and an out node with an edge of capacity `pay`. Give kept passages a huge capacity. By the max-flow min-cut theorem, the maximum flow from room 1 to room n is the cheapest cut.

## Writing The Solution

Read the input, call `cheapestBlock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:slower-chase-through-the-studi-run]]

The time complexity is O(m log n + n^2 · m) in the worst case, far faster in practice and the extra space is O(n + m).

Common mistake: cutting the whole graph, not only the quickest walks. That pays for blocking slow walks which do not matter.

**Make a shortest time longer by cutting the shortest path graph.**
