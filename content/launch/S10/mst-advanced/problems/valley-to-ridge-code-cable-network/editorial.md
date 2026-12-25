## Problem

**Connect valley and ridge huts with cables of XOR cost, only between the two sides.**

```text
Input   Output
3 2     10
1 4 7
5 2
```

The pair 4 and 5 costs 1 and comes first. Then 7 with 5 costs 2, 1 with 2 costs 3, and 1 with 5 costs 4 to join the last two groups. The total is 10.

## Understand The Problem

- Only valley to ridge cables exist.
- With 15000 huts on each side there are about 2 * 10^8 cables.
- The total passes 32 bits.

> **Note:** Equal codes give a cable of cost 0.

## Coming Up With The Solution

### Example 1: two clusters on both sides

Valley codes 0, 8 and ridge codes 1, 9. The cheap cables are 0-1 and 8-9, cost 1 each. These are two groups. The cheapest cable between them is 0-9 or 8-1, cost 9. The total is 11.

**Why this example?** A round of nearest partners is not enough; the groups must still be joined.

### Brute force

List all valley and ridge pairs and run Kruskal. There are about 2 * 10^8 pairs.

### Optimal

Boruvka: each group takes its cheapest cable to another group, so groups at least halve every round. For a valley code we need the smallest XOR with a ridge hut of another group. Build a binary trie of ridge codes, and a second one of valley codes. In each round mark every node bottom up with the one group of its huts, or as mixed. A query walks down towards its own bits and takes the other child only when the near one belongs wholly to its own group.

## Writing The Solution

Read the input, call `xorCable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:valley-to-ridge-code-cable-net-run]]

The time complexity is O(30 · (p + q) · log(p + q)) and the extra space is O(p + q).

Common mistake: splitting by the highest bit as in the one-set XOR problem. Here a half may hold only valley huts, which cannot connect among themselves.

**When the graph is implicit, ask a data structure for the best edge out of each group.**
