## Problem

**Buy the cheapest anchors so that the mast is strictly inside their hull.**

```text
Input     Output
4         12
2 0 5
-1 2 3
-1 -2 4
0 3 10
```

Anchors 1, 2 and 3 point east, north-west and south-west. No gap between neighbours reaches 180 degrees, and their cost is 12.

## Understand The Problem

- Only the direction of an anchor decides safety, so keep the cheapest one per direction.
- A boundary does not count.
- All costs are positive, so a smallest safe set is enough.

> **Note:** Safe means that no closed half plane through the origin holds every chosen direction.

## Coming Up With The Solution

### Example 1: a cross

Anchors east, north, west and south have no safe triangle: any three of them include an opposite pair, and the mast sits on that edge. All four together are safe.

**Why this example?** This is the case that a triangle-only solution misses.

### Brute force

Try all sets of three and four anchors. With 30000 anchors that is about 10^17 sets.

### Optimal

A minimal safe set is three directions with all gaps below 180, or two opposite pairs. The second case is the two cheapest lines that have both directions. For triangles sort the directions together with their opposites, so the opposite of position i is i + m/2. Fix a. Take b within half a turn after a. Then c must lie strictly between the opposite of a and the opposite of b. So, inside the open half turn after -a, we want c before -b: the cheapest ordered pair, cost of c at a position plus cost of the opposite direction at a later position. A segment tree stores the cheapest first, the cheapest second and the cheapest ordered pair, and two children combine in constant time.

## Writing The Solution

Read the input, call `cheapestAnchors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-guy-wires-around-mast-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the four anchor case, or letting two opposite anchors join a triangle.

**When a condition is about arcs, add the opposite directions and every partner becomes a range.**
