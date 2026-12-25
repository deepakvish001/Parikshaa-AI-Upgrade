## Problem

**Choose the cheapest villages for depots so that every village reaches one with its own limit.**

```text
Input       Output
5 4         12
2 0 5 1 5
4 9 3 6 2
1 2 2
2 3 5
3 4 1
4 5 4
```

Village 2 cannot walk anywhere, so it pays 9. Village 4 can reach only villages 3 and 4, and pays 3 at village 3. Every other village reaches one of these two depots, so the answer is 12.

## Understand The Problem

- Each village has its own limit, so groups differ between villages.
- A depot serves every village whose group contains it.
- The cost can pass 32 bits.

> **Note:** A village may always build at home.

## Coming Up With The Solution

### Example 1: one small group inside a large one

Take villages 1, 2, 3 in a line with paths of difficulty 2 and 8, limits 2, 0, 9 and costs 4, 7, 1. Village 2 must pay 7 itself. Village 1 reaches village 2, which already has a depot. Village 3 reaches all of them. The total is 7.

**Why this example?** A depot forced by the smallest limit also serves the bigger groups around it.

### Brute force

Try every set of depot villages and check each village. With 15000 villages this is impossible.

### Optimal

The group of a village is its connected part using paths up to its limit. Two such groups never overlap partly: they are apart or nested. So a depot placed inside each smallest group also serves all groups around it, and the smallest groups are apart, so each needs its own depot, best at its cheapest village. Sort villages by limit, add paths up to that limit with a disjoint set, and keep for each group its cheapest cost and whether it already contains a demand. A group without one pays.

## Writing The Solution

Read the input, call `depotCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:relief-depot-every-village-can-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: losing the flag when two groups merge, which pays for a depot that is not needed.

**Groups under rising limits are nested, so only the smallest demands cost money.**
