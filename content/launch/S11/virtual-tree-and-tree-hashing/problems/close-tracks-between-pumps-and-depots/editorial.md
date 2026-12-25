## Problem

**For each day, close tracks of the smallest total cost so that pumps and depots are never connected.**

```text
Input       Output
5 2         1
1 2 5       3
2 3 2
2 4 3
4 5 1
1 1 3 5
2 1 3 5 1
```

In day 1 the route from 3 to 5 has tracks of cost 2, 3 and 1, so one barrier of cost 1 is enough. In day 2 each pump is cut off by its own cheapest track.

## Understand The Problem

- A day has two groups of junctions; members of one group may stay connected.
- Junctions that are not listed are free: they can end up on either side.
- You pay for a track once, when you close it.

> **Note:** Both groups change every day, so nothing about the sides can be prepared in advance.

## Coming Up With The Solution

### Example 1: a fork that is not worth keeping together

Junction 2 has depots below it at 3 and 4, reached by tracks of cost 4 each, and a track of cost 10 up to junction 1. A pump is at 1. Putting junction 2 on the depot side closes only 1-2 for 10. Putting it on the pump side closes both lower tracks for 8, which wins.

**Why this example?** The best side of a junction depends on the price of the edge above and below it, so both sides must be kept.

### Brute force

Try all `2^(n-1)` sets of closed tracks. That already fails for 40 junctions.

### Optimal

After closing, give every junction a side. Pumps must be on the pump side, depots on the depot side, and a track is paid exactly when its ends differ. So a DP with two states per junction solves one day. Branches with no listed junction cost nothing, and a plain path between two important junctions needs one barrier at most, at its cheapest track. So keep only the listed junctions and the lowest common ancestors of neighbours in entry order. Find the path minimum with binary lifting. Then for each child, `parent[side]` gains the smaller of `child[side]` and `child[other] + cut`. A listed junction has the wrong side set to a huge number.

## Writing The Solution

Read the input, call `leastClosing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:close-tracks-between-pumps-and-run]]

The time complexity is O((n + Σ(x + y)) log n) and the extra space is O(n log n).

Common mistake: using the track next to the lower junction as the price of a small-tree edge. The cheapest track may be anywhere on the path.

**Compress the tree, but remember what each compressed path can do: here, its cheapest cut.**
