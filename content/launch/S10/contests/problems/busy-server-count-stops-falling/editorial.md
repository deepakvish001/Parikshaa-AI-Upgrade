## Problem

**Find when the number of busy servers stops changing, and its final value.**

```text
Input         Output
6             2 4
2 3 1 3 4 6
```

Server 5 is empty after one second and server 4 after two. The loop `1 2 3` and server 6 stay busy.

## Understand The Problem

- All queues move together.
- A server can hold many queues but counts once.
- `to[i] = i` keeps its queue for ever.

> **Note:** A queue never gets lost; it only moves towards a loop.

## Coming Up With The Solution

### Example 1: a chain

With 1 to 1, 2 to 1, 3 to 2: busy servers are 3, then `1 2`, then only `1`. So t = 2 and the count is 1.

**Why this example?** The longest chain decides the time.

### Brute force

Move the set of busy servers second by second. A chain of `10^5` servers takes about `5·10^9` steps.

### Optimal

A server is busy at second `t` only if some chain of `t` arrows ends at it. A server with no incoming arrow is empty from second 1. Remove all such servers, then the servers that have no arrow left, and so on. Round number `r` removes exactly the servers that become empty at second `r`, so the number of rounds is the answer `t`. The servers never removed lie on loops, and they are busy for ever.

## Writing The Solution

Read the input, call `steadyMoment`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:busy-server-count-stops-fallin-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Giving a node the depth of its last handled child instead of the deepest one.

**With one arrow out of every node, peel from the leaves to find tails and loops.**
