## Problem

**For each question, count the open tunnels that lie on every route between two caves.**

```text
Input   Output
6 4 8   1
1 2     2
2 3     3
3 1     1
3 4     -1
3 1 4
2 1
3 1 2
1 4 5
3 2 5
1 5 3
3 2 5
3 1 6
```

First 1, 2, 3 is a ring, so only 3-4 counts. Later the ring is open and the routes are chains of 2 and 3 tunnels, until 5-3 makes a new ring. Cave 6 is never joined.

## Understand The Problem

- A tunnel on a ring can always be avoided; any other tunnel on the route cannot.
- Two tunnels between the same caves already form a ring.
- No route gives `-1`; the same cave gives `0`.

> **Note:** Tunnels fall shut, so glued rings may come apart again. That is why time is halved.

## Coming Up With The Solution

### Example 1: a stretch with two named caves

Lasting tunnels are 1-2, 2-3, 3-1, 3-4, 4-5, 5-6 and 4-7. Only the caves 1 and 6 are named. The ring 1, 2, 3 becomes one place. Cave 7 is a dead end and is cut off. The caves 4 and 5 lie on a chain, so one long tunnel of length 3 is left.

**Why this example?** All three ways to shrink are used, and 7 tunnels become 1.

### Brute force

One walk over the whole map for each question: 7500 questions times 100000 caves and tunnels is about 7.5 · 10^8 slow steps.

### Optimal

Take a stretch of events. Tunnels open during all of it form the map. Build a spanning forest, and let every other tunnel glue its ring with a union-find. Keep the named places and the forks between them. A chain becomes one tunnel with a length. With `k` named places at most `2k` remain. Go into both halves with this map. At a single question the total length is the answer.

## Writing The Solution

Read the input, call `weakTunnels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tunnels-no-team-can-avoid-run]]

The time complexity is O(n + m + q log q), times a very slow factor of the union-find and the extra space is O(n + m + q).

Common mistake: dropping a fork because no event names it.

**Before you split time, shrink the graph to what the events in it can still see.**
