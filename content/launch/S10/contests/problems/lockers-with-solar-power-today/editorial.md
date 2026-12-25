## Problem

**For each day, find the cheapest set of cables that joins every locker to some solar locker.**

```text
Input         Output
5 6 4         14
1 2 4         10
2 3 2         3
3 4 7         0
4 5 1
1 5 9
2 4 8
1 4
2 1 3
3 5 3 1
5 1 2 3 4 5
```

The tree of cheapest cables costs 14. Every extra solar locker lets one dear cable stay coiled.

## Understand The Problem

- All solar lockers behave like one single locker.
- With one solar locker the answer is the ordinary minimum spanning tree.
- Each further solar locker saves one cable of that tree.

> **Note:** The saved cable must be chosen so that no part is left without a solar locker.

## Coming Up With The Solution

### Example 1: a line with three solar lockers

Take lockers 1 to 4 in a line with costs 2, 8 and 3, and solar lockers 1, 2 and 4. The tree costs 13. Between 1 and 2 the dearest cable costs 2, and between 2 and 4 it costs 8. The saving is 10, so the answer is 3.

**Why this example?** It shows that the saving is made pair by pair, not by dropping any dear cables.

### Brute force

For every day join the solar lockers first and run Kruskal again. With 20000 days this is far too slow.

### Optimal

Run Kruskal once and keep the lockers of every group in one linked line. When two groups join by a cable of cost c, put one line after the other and write c in the gap. Costs only grow, so the dearest gap between two places is the cost at which they met. Contracting the solar lockers saves, for the lockers sorted by place, the largest gap between each neighbouring pair. A sparse table gives each maximum at once, and the answer is the tree cost minus their sum.

## Writing The Solution

Read the input, call `cableCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lockers-with-solar-power-today-run]]

The time complexity is O(m log m + n log n + S log S), S is the sum of k and the extra space is O(n log n).

Common mistake: taking the dearest cable from the first solar locker to each other one, which can save one cable twice.

**A merge order turns path maxima into range maxima.**
