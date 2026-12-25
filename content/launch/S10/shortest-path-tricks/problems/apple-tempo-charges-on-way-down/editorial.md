## Problem

**For every village find the smallest starting charge that still reaches village n.**

```text
Input     Output
4 4 10    8 3 8 0
5 9 2 4
1 2 1
2 3 2
3 4 6
1 4 12
```

The answers 8, 3, 8 and 0 come from walking back from village n. Village 2 is cheap because its road down to village 3 refills the battery.

## Understand The Problem

- A road costs its length plus the change of height.
- The charge never goes above C and never below 0.
- Village n needs 0.

> **Note:** A loop gives nothing: going around it costs exactly its total length, which is positive.

## Coming Up With The Solution

### Example 1: one climb and one long descent

Heights 10, 40, 0 for villages 1, 2, 3, roads 1-2 and 2-3 of length 2. From 2 to 3 the cost is −38, so village 2 needs 0. From 1 to 2 the cost is 32, so village 1 needs 32: the descent comes too late to help.

**Why this example?** It shows that a gain later on the route cannot pay for a climb before it.

### Brute force

Improve every road again and again until nothing changes. It can take n sweeps of m roads, which is too slow at the limits.

### Optimal

Work backwards. If v needs `need_v`, then u needs `max(0, len + h_v − h_u + need_v)` to use the road, and the road is useless when this passes C. Costs are negative sometimes, so ordering by need alone fails. But add the height: the new value of need plus `h_u` is at least `len + h_v + need_v`, which is larger than the key of v. So keys only grow, and Dijkstra ordered by need plus height is correct.

## Writing The Solution

Read the input, call `leastCharge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:apple-tempo-charges-on-way-dow-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: adding up the whole route's cost first and cutting at zero only at the end.

**When costs are a positive length plus a change of potential, add the potential to the key.**
