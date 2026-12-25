## Problem

**For each request, find the lowest agent on both chains whose limit is at least `x`, or `-1`.**

```text
Input                 Output
6 3                   3
900 50 700 20 10 30   1
1 1 2 2 3             -1
6 3 600
4 5 60
4 6 1000
```

Agents 6 and 3 meet at agent 3, who may sign 600. Agents 4 and 5 meet at agent 2, who may sign only 50, so the answer climbs to the head.

## Understand The Problem

- The agents on both chains are the chain of the lowest common boss `l` of `a` and `b`.
- So the answer is the first agent from `l` upwards with `limit ≥ x`.
- Limits have no order along a chain.

> **Note:** Store `limit[0]` as a very large number. Then a jump never passes above the head, and ending at 0 means `-1`.

## Coming Up With The Solution

### Example 1: a weak meeting point

Take a line of agents 1 to 5 with limits 8, 1, 7, 1, 1. A request for agents 5 and 4 with 5 rupees meets at agent 4. Agent 4 has 1, agent 3 has 7, so the answer is 3, though the head could also sign.

**Why this example?** The answer is neither the meeting point nor the head.

### Brute force

Walk up both chains for every request and then keep walking. In one long line this is about 900 million steps.

### Optimal

Build tables of the boss `2^j` steps up and of the largest limit among those `2^j` agents, starting with the agent itself. Lift `a` and `b` to find `l`. Then, for `j` from large to small, if the largest limit of the stretch from `l` is below `x`, jump over it. After the last step you stand on the first agent who may sign.

## Writing The Solution

Read the input, call `lowestSigners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lowest-common-boss-who-can-sig-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: binary searching on the limit of the agent at the end of the jump, as if limits grew upwards.

**A maximum per jump turns any first-ancestor question into a descent.**
