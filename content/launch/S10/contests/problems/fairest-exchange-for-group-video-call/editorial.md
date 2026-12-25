## Problem

**For each call, find the exchange whose largest signal time to the users is smallest.**

```text
Input     Output
6         1 8
1 4       2 4
1 5
2 1
2 4
3 3
2
3 4 5 6
2 4 1
```

In call 1 of the first sample the farthest users are 5 and 6, 16 apart. Half of 16 is 8, and exchange 1 is exactly 8 from each of them.

## Understand The Problem

- The delay of a host is decided by the user farthest from it.
- A host outside the path of the farthest pair is never better than the point where it joins that path.
- Cable times differ, so the middle is measured in time, not in cables.

> **Note:** If `a` is the farthest from any user, and `b` the farthest from `a`, then `a` and `b` are a farthest pair.

## Coming Up With The Solution

### Example 1: a path with uneven cables

A path of three cables with times 10, 1, 1 and users at both ends. The pair is 12 apart. Climbing from the far end, 1 and 2 are within 6, but the next node is 12 away. So compare the node at 2 (delay 10) with the node above it at 12 (delay 12). The host is the node at 2.

**Why this example?** It shows that the best node may be on either side of the middle.

### Brute force

From every user walk the whole tree and keep the largest distance at every exchange. That is n times the sum of k, more than a billion steps.

### Optimal

Build binary lifting tables. A distance is `root[u] + root[v] - 2 · root[lca]`. Sweep once from the first user to get `a`, once from `a` to get `b`. Let `a` be the one farther from exchange 1; the middle is then on its way up. Lift from `a` while the climbed time is at most half. Compare that node with its parent; on a tie the parent has the smaller number.

## Writing The Solution

Read the input, call `relaySpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fairest-exchange-for-group-vid-run]]

The time complexity is O((n + q + K) log n) and the extra space is O(n log n).

Common mistake: counting cables instead of time, or not checking the parent.

**A group's centre depends only on its farthest pair.**
