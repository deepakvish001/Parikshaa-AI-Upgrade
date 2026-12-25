## Problem

**Put caskets into trays of strictly larger caskets so that as few as possible stay outside.**

```text
Input      Output
6 1        3
12 12 12
8 3 6
9 2 2
1 1 1
5 4 7
2 1 2
```

In the second sample the big casket has two trays, so both middle caskets go inside it, and the tiny one goes inside one of them. In the first sample every casket has one tray.

## Understand The Problem

- Turning means only the sorted sides matter.
- Each casket goes into at most one tray, and each tray takes at most one casket.
- Strictly smaller on all sides means there can be no circle of caskets.

> **Note:** Every casket put inside lowers the count on the shelf by exactly 1.

## Coming Up With The Solution

### Example 1: a choice that must be undone

Take one tray each and caskets (1,1,1), (2,2,9), (3,3,3), (4,4,4). If (1,1,1) takes (2,2,9), nothing is gained for the others, but (2,2,9) fits nowhere. Put (1,1,1) in (3,3,3) and (3,3,3) in (4,4,4). The shelf keeps (2,2,9) and (4,4,4).

**Why this example?** It shows that a free choice of holder matters, so a simple greedy can lock a tray that someone else needs.

### Brute force

Try every holder for every casket. The number of choices grows like a factorial.

### Optimal

Sort the sides of each casket. Make a bipartite graph: the left side is every casket as a guest, the right side is every casket as a holder with `c` places. Join a guest to each larger holder. A maximum matching places the most caskets. Because sizes only grow along the edges, any matching can be built for real. The answer is `n` minus the matching.

## Writing The Solution

Read the input, call `casketsOnShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jewel-caskets-inside-caskets-run]]

The time complexity is O(c · n³) and the extra space is O(n²).

Common mistake: giving each casket one place only, or greedily filling the smallest holder.

**Fewest outer boxes is `n` minus a matching, and several trays are just several copies of a holder.**
