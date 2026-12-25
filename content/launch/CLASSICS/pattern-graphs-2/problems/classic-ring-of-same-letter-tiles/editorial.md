## Problem

**Decide if the tiles of one letter form a closed ring anywhere.**

```text
Input   Output
3 3     YES
xxy
xxz
zyy
```

The four `x` tiles in the top left square touch each other in a circle, so the answer is YES.

## Understand The Problem

- Only tiles that share a side are connected; corners do not count.
- A ring uses one letter and does not repeat a tile.
- Going to a tile and straight back is not a ring, because it uses only 2 tiles.

> **Note:** In a grid, any loop of side-touching tiles already has at least 4 tiles, so you only need to find whether a loop exists.

## Coming Up With The Solution

### Example 1: a long path that is not closed

Take rows `qqq`, `qrr`, `qqq`. The `q` tiles run along the top, down the left side and along the bottom. The ends of the top and bottom rows at the right are not side by side, because an `r` tile lies between them. So the path is open and the answer is NO.

**Why this example?** Seven equal tiles are many, yet they close nothing. The size of a group alone proves nothing.

### Brute force

Remove every tile that has fewer than 2 remaining neighbours of its letter, round after round. A tile on a ring always keeps 2. On a long winding path a round may remove very few tiles, so 250000 tiles can need billions of checks.

### Optimal

See each tile as a node and each pair of touching equal tiles as an edge. A group of nodes joined without any loop is a tree. Add the edges one by one with union find, looking only right and down so that each edge is used once. If an edge connects two tiles that are already in the same group, there was another way between them, and the edge closes a ring. If no edge does that, there is no ring.

## Writing The Solution

Read the input, call `hasRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-ring-of-same-letter-ti-run]]

The time complexity is O(h · w · α(h · w)) and the extra space is O(h · w).

Common mistake: in a depth first search, counting the tile you just came from as a visited neighbour. Then every pair of equal tiles looks like a ring.

**An edge inside one group is exactly what makes a cycle in an undirected graph.**
