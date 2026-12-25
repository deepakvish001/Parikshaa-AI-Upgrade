## Problem

**Find the fewest minutes from village 1 to village n with walking and flights.**

```text
Input     Output
4 1 2 2   9
10 4
0 0 1 3
2 3 1
```

Flying to village 4 straight away bolts both fittings. Going first to village 3, which already carries fitting 0, leaves only fitting 1 to bolt, so the total is 9.

## Understand The Problem

- A set of fittings is a number with B bits.
- Only fittings that the landing place needs and the start lacks cost time.
- Every flight costs F in addition.

> **Note:** There are at most 4096 different sets, far fewer than the pairs of villages.

## Coming Up With The Solution

### Example 1: one missing fitting at a time

Village 1 needs nothing, village 2 needs fitting 0 and village 3 needs fittings 0 and 1. Prices are 3 and 4, F is 1, and there are no paths. Flying 1 to 3 costs 1 + 7 = 8. Flying 1 to 2 and then 2 to 3 costs 4 + 5 = 9, so the direct flight wins.

**Why this example?** Splitting a flight pays F twice, which the model counts because every entry costs F.

### Brute force

Dijkstra on villages with a flight to every other village. It has n² flights, far too many for 20000 villages.

### Optimal

Make one extra node for each set s. From set s you can add one missing fitting b for p_b minutes, or remove one for free. So the shortest way from set a to set c is exactly the price of the fittings in c that are not in a. Village u enters node need_u for F minutes, and node s leads for free to each village whose need is s. Then one Dijkstra over villages, sets and footpaths gives the answer. Sets have only B neighbours each, so the graph is small.

## Writing The Solution

Read the input, call `rescueTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:helicopter-fittings-between-mo-run]]

The time complexity is O((n + 2^B · B + m) · log) and the extra space is O(n + 2^B · B).

Common mistake: adding the price for fittings that only have to come off.

**A price that adds up bit by bit is a walk on the graph of bit sets.**
