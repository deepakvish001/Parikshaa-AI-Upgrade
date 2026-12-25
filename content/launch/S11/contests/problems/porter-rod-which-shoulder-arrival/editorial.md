## Problem

**For every junction, find which parities a route from the jetty without repeated junctions can have.**

```text
Input   Output
5 5     LRBBB
1 2
2 3
3 4
4 2
4 5
```

In sample 1 the triangle `2-3-4` is odd. The porter can go round either side of it, so 3, 4 and 5 are free.

## Understand The Problem

- A route never repeats a junction, so walking a loop again and again is not allowed.
- `L` is an even number of lanes and `R` is an odd number.
- `B` means two different routes with different parity exist.

> **Note:** A piece that stays connected after closing any one junction is a biconnected component. A single lane is also such a piece.

## Coming Up With The Solution

### Example 1: a square, then a triangle

Take the square `1-2-3-4` and a triangle `3-5-6`. The square is even, so 2 and 4 are `R` and 3 is `L`. The triangle starts at 3 and is odd, so 5 and 6 are `B`.

**Why this example?** The odd loop sits behind junction 3, so it changes nothing for 2, 3 and 4.

### Brute force

Try every route without repeats. With thousands of loops the number of routes is astronomically large.

### Optimal

A route to a junction passes through a fixed chain of pieces. In a bipartite piece the parity between entry and exit is fixed. In a non-bipartite one, both parities exist. So find the pieces with one DFS, check each by the depth parity of its lane ends, and push the flag down from the jetty.

## Writing The Solution

Read the input, call `shoulders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porter-rod-which-shoulder-arri-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: searching states (junction, parity) with BFS, which counts walks that repeat junctions.

**Parity of simple paths is decided block by block.**
