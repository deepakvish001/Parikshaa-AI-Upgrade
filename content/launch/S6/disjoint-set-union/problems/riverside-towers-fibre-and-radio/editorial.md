## Problem

**Carry out fibre and radio orders, and report the new pieces and the number of networks.**

```text
Input   Output
5 4     2 3
1 2 4   0 2
2 1 5   2 1
1 1 5   0 1
1 3 5
```

The first order lays 2-3 and 3-4. The radio link joins 1 and 5. The third order finds 2-3 and 3-4 done and lays the other two, which merges everything. The fourth lays nothing.

## Understand The Problem

- A gap is the place between towers i and i + 1.
- Fibre is about gaps, networks are about towers.
- Radio links can connect towers without filling any gap.

> **Note:** Two towers in one network may still have an empty gap between them.

## Coming Up With The Solution

### Example 1: radio does not fill a gap

Take 4 towers. Radio 2-4 leaves 3 networks. Fibre 1 to 4 lays 3 pieces. The pieces 1-2 and 2-3 merge networks, so only 1 network remains, and the piece 3-4 changes no count, but it is still laid.

**Why this example?** The third piece joins nothing new, yet it counts as a laid piece.

### Brute force

Visit every gap from l to r for every order. A full-length order repeated 40000 times costs billions of steps.

### Optimal

Use two disjoint set unions. The first holds towers and counts networks. The second holds gaps, where the root of i is the first gap at or after i with no fibre. For a fibre order start at the root of l, and while it is below r: lay it, union its two towers, point it to the next gap and jump again. Each gap is laid once in total.

## Writing The Solution

Read the input, call `towerOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:riverside-towers-fibre-and-rad-run]]

The time complexity is O((n + q) · α(n)) and the extra space is O(n).

Common mistake: using the network structure to decide which gaps to skip.

**When work on a position is finished, make a pointer jump over it.**
