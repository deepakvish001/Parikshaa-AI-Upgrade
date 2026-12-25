## Problem

**For each single track, find the shortest time when that track is shut.**

```text
Input   Output
4 5     4 5 2 2 2
1 2 1
2 4 1
1 3 2
3 4 3
2 3 1
```

The route 1-2-4 takes 2. Track 5 lets the trolley avoid track 1, and tracks 3 and 4 avoid both. Shutting any track outside the route changes nothing.

## Understand The Problem

- Only one track is shut at a time.
- A second track between the same bays is a different track.
- Times are positive and can add up beyond 32 bits.

> **Note:** A track that is not on the chosen shortest route has the normal time as its answer. Only route tracks need work.

## Coming Up With The Solution

### Example 1: one bypass over two route tracks

Take the route 1-2-3-4 with times 1, 1, 1 and one extra track 1-3 of time 5. The extra track leaves the route at bay 1 and rejoins at bay 3, so it replaces the first two route tracks, with time 5 + 1 = 6. Nothing replaces the third, so its answer is -1.

**Why this example?** It shows that each extra track helps only a continuous stretch of the route.

### Brute force

Shut each track and search again. A route can have 20000 tracks, so that is 20000 searches over 30000 tracks.

### Optimal

Run Dijkstra from bay 1 and from bay `n`, and fix the route taken from the first tree. For each bay note `L`, the route position where its tree path from bay 1 leaves the route, and `R`, where its tree path to bay `n` joins it, using the route for route bays. Without route track `i`, a best way follows the first tree, crosses one outside track `(u, v)`, and follows the second tree, where `L[u] ≤ i < R[v]`. So every outside track, in both directions, offers `d1[u] + w + dn[v]` to the positions from `L[u]` to `R[v] − 1`. Sort the offers, and let each fill only empty positions, skipping filled ones with a disjoint set.

## Writing The Solution

Read the input, call `detourTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trolley-time-when-one-track-fa-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: excluding every track between two route bays instead of only the chosen one.

**With one edge gone, a shortest path leaves the old trees only once.**
