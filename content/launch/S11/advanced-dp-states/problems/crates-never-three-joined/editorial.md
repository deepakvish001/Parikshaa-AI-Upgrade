## Problem

**Place the most crates so that no touching group has three, and count the ways.**

```text
Input   Output
1 4     3 2
....
```

In a row of four free cells, all four make one big group. Leaving out the second or the third cell gives groups of sizes 1 and 2, so 3 crates in 2 ways.

## Understand The Problem

- Touching means sharing a side; corners do not count.
- A group may be a straight pair, but never a line of three or an L shape.
- Two sets are different when some cell differs.

> **Note:** With pillars everywhere, the empty placement is the single way.

## Coming Up With The Solution

### Example 1: a two by two block

In a `2 × 2` floor, three crates always form an L, so the best is 2. Any 2 of the 4 cells are fine: side by side they are a pair, on a diagonal they are two singles. That gives 6 ways.

**Why this example?** It shows that the L shape is forbidden even though no straight line of three exists.

### Brute force

Try all sets of cells. With 480 cells this is impossible.

### Optimal

A group of three or more has a crate with two neighbours, and a crate with two neighbours is already such a group. But checking only the new cell is not enough: its neighbour may get a second friend. So the profile keeps, for every column, the last decided cell as empty, lone or paired. A new crate is allowed when at most one of the cell above and the cell on the left is occupied, and that one is lone. Then both are paired. Each profile keeps the best count and the number of ways to reach it; a larger count replaces the ways, an equal count adds them. The profiles are at most `3^8`, for 480 cells.

## Writing The Solution

Read the input, call `placeCrates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crates-never-three-joined-run]]

The time complexity is O(h · w · 3^w) and the extra space is O(3^w).

Common mistake: Storing only one bit per column, or forgetting to mark the left neighbour as paired when the new crate joins it.

**Put into the profile exactly what a future neighbour must know about an old cell.**
