## Problem

**Connect all points with the cheapest tracks, where a track costs the larger of the two gaps.**

```text
Input   Output
4       11
0 0
3 1
3 5
7 2
```

From village 1 the cheapest track goes to village 2 (cost 3). From the group {1, 2}, villages 3 and 4 are each 4 away through village 2. So the total is 3 + 4 + 4 = 11.

## Understand The Problem

- There is no list of roads: any pair of villages can be joined.
- The cost is the maximum of the two gaps, not their sum.
- With one village the answer is `0`.

> **Note:** For 1500 villages there are about 1.1 million pairs.

## Coming Up With The Solution

### Example 1: three villages in a corner shape

Take points (0, 0), (6, 2) and (7, 9). The pair costs are 6, 9 and 7. Start at the first village and take the track of cost 6. Now the third village costs 9 from the first and 7 from the second, so take 7. The total is 13.

**Why this example?** The best cost of the third village drops after the second one joins, which is the heart of the method.

### Brute force

List every pair, sort by cost and join groups. It is correct but keeps over a million tracks in memory.

### Optimal

The cheapest track leaving the connected group can always be used. So keep `best[i]`, the cheapest track from the group to village `i`. Pick the smallest outside value, add that village, and lower the values of the others using only its point. Each of the `n` rounds costs O(n), so O(n²) in all and only O(n) memory. A heap would not help here, because every village is a neighbour of every other.

## Writing The Solution

Read the input, call `trackCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tanker-tracks-between-villages-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: using the sum of the gaps, which is the right cost only when a tractor cannot move diagonally.

**On a complete graph, a simple array beats sorting all edges.**
