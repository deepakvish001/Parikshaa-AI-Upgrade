## Problem

**For a phone u and a time t, count the calls that are on the same phone as u's call at second t.**

```text
Input         Output
6 3           2
2 3 1 1 4 4   2
5 1           3
4 1
5 4
```

In the first sample 5 and 6 forward to 4, so after one second their calls sit together, and they never part again.

## Understand The Problem

- Every phone has one way out: cycles with trees flowing into them.
- `depth` is the number of seconds a call needs to reach its cycle.
- On a tree, only calls from the same depth can meet. On the cycle, calls of different depths can meet.

> **Note:** Two calls that meet once move together for ever.

## Coming Up With The Solution

### Example 1: a cycle of three phones

Cycle places 0, 1, 2. A call that starts 2 steps before place 1 has phase 1 - 2 = -1, which is 2 modulo 3. A call starting on place 2 has phase 2. Both are on place 1 at second 2 and stay together.

**Why this example?** It shows why the depth is subtracted from the entry place.

### Brute force

Move all calls for every question. Even with jumps that double, this is about n times q times 60 steps.

### Optimal

Remove phones nobody forwards to, again and again; what stays are cycles. Walk each tree from its cycle phone to get depth, entry place and a subtree range. If `t < depth[u]`, find the ancestor `v` on the walk stack and count, by binary search, the nodes of depth `depth[u]` in the range of `v`. Else count, in the sorted depths of u's phase group, those at most `t`.

## Writing The Solution

Read the input, call `sharedRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forwarded-calls-meeting-on-one-run]]

The time complexity is O(n + q log n) and the extra space is O(n + q).

Common mistake: counting deep calls that have not reached the cycle yet.

**On a cycle, a call's phase is its entry place minus its depth.**
