## Problem

**For each x, count the places a walker on some shortest route from 1 to n can be after x metres.**

```text
Input         Output
4 5 6         1 2 2 2 1 0
1 2 2
2 4 4
1 3 3
3 4 3
2 3 5
0 1 2 3 6 7
```

Both routes 1-2-4 and 1-3-4 have length 6. At x = 2 the places are village 2 and a point inside track 1-3.

## Understand The Problem

- Only tracks and villages on some shortest route can hold the messenger.
- A village is counted once, but two tracks give two different points.
- If village n is unreachable, or x is longer than the shortest route, the count is 0.

> **Note:** Track lengths are at least 1, so a point inside a track is never a village.

## Coming Up With The Solution

### Example 1: a dead end

Take tracks 1-2 of 3, 2-4 of 3 and 2-3 of 1. The shortest route is 1-2-4 with 6 metres. At x = 4 a walker who only looks forward from village 1 might think village 3 is possible, since it is 4 metres away. But from village 3 the whole route would be longer than 6. So the only place is inside track 2-4.

**Why this example?** It shows that being a shortest way to a point is not enough; the rest of the walk to n must also be shortest.

### Brute force

For every x, check every village and every track. With 20000 values and 20000 tracks that is about 800 million checks.

### Optimal

Find distances `d1` from village 1 and `dn` from village n. A track walked from `a` to `b` is on a shortest route exactly when `d1[a] + w + dn[b]` equals the total. It is then walked between distances `d1[a]` and `d1[a] + w`, so it holds one point for every x strictly inside. Sort all starts and ends: the number holding x is starts below x minus ends at most x. Add the good villages with `d1` equal to x, found in a third sorted array.

## Writing The Solution

Read the input, call `placesAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:where-can-the-walker-be-now-run]]

The time complexity is O((n + m + q) log(n + m)) and the extra space is O(n + m + q).

Common mistake: testing only `d1[a] + w == d1[b]`. That keeps tracks which lead to dead ends.

**Turn each edge of the shortest-route graph into an interval on the distance line, and questions about positions become counting.**
