## Problem

**Find the best guaranteed time from camp 1 to camp n when one trail may be buried at any moment.**

```text
Input   Output
5 7     8
1 2 2
2 5 3
1 3 4
3 5 4
2 3 2
3 4 2
4 5 3
```

If the trail 1-2 is buried at the start, he needs 4 + 4 = 8 over camp 3. If 2-5 is gone when he stands at camp 2, he needs 2 + 2 + 4 = 8.

## Understand The Problem

- He sees a buried trail only at one of its two camps.
- After the storm has struck, the rest is a normal shortest path without that trail.
- If a buried trail can cut him off, the answer is `-1`.

> **Note:** The storm gains nothing by striking a trail he will not use, so only his next best trail matters.

## Coming Up With The Solution

### Example 1: two trails between the same camps

Two camps are joined by trails of 7 and 9. If nothing is buried he needs 7. If the storm takes the first, he needs 9. So the safe time is 9.

**Why this example?** The second trail between the same camps is a full detour.

### Brute force

Try each buried trail with its own search. For 30000 camps that is 30000 searches.

### Optimal

Let `D(v)` be the safe time from `v` before the storm. At `v` the storm may take the best trail, and then he needs `R(v)`, the shortest way without it. Or he walks a trail to `u` and needs `w + D(u)`. So `D(v) = max(R(v), min(w + D(u)))`, and a second Dijkstra from camp n finds it. For `R(v)`, build the tree of shortest paths to n. A detour goes down inside the subtree of `v`, leaves it by a trail `(x, y)` outside the tree, and then goes straight to n. Its time is `dist[x] + w + dist[y] - dist[v]`. So sort these trails by `dist[x] + w + dist[y]`. Each trail settles all camps on its tree path that have no detour yet, and union-find jumps over the settled ones.

## Writing The Solution

Read the input, call `safeTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-trail-may-vanish-tonight-run]]

The time complexity is O(m log n) and the extra space is O(n + m).

Common mistake: staying on the shortest path. A longer way with better detours can be safer.

**First find what a failure costs at each camp, then search for the best worst case.**
