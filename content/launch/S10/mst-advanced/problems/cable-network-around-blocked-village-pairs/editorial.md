## Problem

**Connect all villages as cheaply as possible when some pairs can never be joined directly.**

```text
Input       Output
5 4         34
1 5 2 8 4
1 2
1 3
1 5
2 3
```

Village 1 has the smallest fee but is cut from villages 2, 3 and 5, so its cable goes to village 4 for 9. The other cables are 3-5, 2-5 and 3-4, and the total is 34.

## Understand The Problem

- Almost all pairs are allowed, so they cannot be listed.
- A cable costs the two fees added.
- The allowed cables may fail to connect everyone.

> **Note:** A gorge blocks only the direct cable.

## Coming Up With The Solution

### Example 1: a cheap village that cannot help

Fees 1, 2, 6 with a gorge between villages 1 and 2. The allowed cables are 1-3 costing 7 and 2-3 costing 8. Both are needed, so the answer is 15, even though the two cheapest villages are 1 and 2.

**Why this example?** The greedy link between the cheapest villages may be forbidden.

### Brute force

List all allowed pairs and run Kruskal. There can be 450 million pairs.

### Optimal

Boruvka: in each round every group takes its cheapest cable to another group, so the number of groups at least halves. Sort villages by fee once. For village `t`, walk the order from the cheapest until a village of another group that is not across a gorge. A run of villages of its own group is skipped with a precomputed jump. After a run comes a village of another group, which either stops the walk or uses up one of the gorges of `t`. So a round costs `O(n + k)`. If a round joins nothing, return `-1`.

## Writing The Solution

Read the input, call `cableCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cable-network-around-blocked-v-run]]

The time complexity is O((n + k) log n) and the extra space is O(n + k).

Common mistake: stepping over your own group one village at a time, which turns quadratic once one group becomes large.

**When almost every edge exists, pay only for the missing ones.**
