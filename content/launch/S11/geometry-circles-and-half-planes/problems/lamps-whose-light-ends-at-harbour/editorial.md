## Problem

**For each range of lamps, find how far from the harbour a point lit by all of them can be.**

```text
Input   Output
2 2     6.000000000
3 0     4.800000000
0 4
1 1
1 2
```

One lamp at distance 3 gives 6. With both lamps, the hull is a segment at distance 2.4 from the harbour, so the answer is 4.8.

## Understand The Problem

- Lamp `c` lights point `p` exactly when `|p|² ≤ 2·(p · c)`.
- In a unit direction `u`, the light of all lamps ends at `2 · min(u · c)`.
- If no direction has all these positive, the answer is 0.

> **Note:** So we want the direction with the largest minimum. That largest minimum equals the distance to the convex hull of the centres: the nearest hull point `h` gives `u = h/|h|`, and every lamp has `u · c ≥ |h|`.

## Coming Up With The Solution

### Example 1: three lamps in a row beside the harbour

Lamps at (4, 3), (4, -5) and (7, 1). The hull has a side on the line x = 4, and the nearest point (4, 0) lies on it. So the answer is 8. No single lamp is that close.

**Why this example?** The nearest point is inside a side of the hull, so looking only at lamps would be wrong.

### Brute force

Build the hull of the chosen lamps for every night. That is 40000 lamps times 10000 nights.

### Optimal

Keep the hull of every segment tree node. The extreme lamp of a range in a direction is then found by binary search in a few hulls. Start at one lamp. Ask for the extreme lamp towards the harbour, past the current point or segment. If nothing is further, stop. Else keep the two points of the new triangle that are nearest, or answer 0 if the triangle holds the harbour. All tests use exact integers.

## Writing The Solution

Read the input, call `farthestSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamps-whose-light-ends-at-harb-run]]

The time complexity is O((n + q · k · log n) · log n), k is the number of rounds of the closest-point search, small in practice and the extra space is O(n log n).

Common mistake: taking the best answer of the separate tree nodes. A side may join two nodes.

**A max of a min of dot products is a distance to a hull.**
