## Problem

**For each straight run, decide whether it shares a point with a convex polygon, walls and inside included.**

```text
Input      Output
4 6        YES
0 0        NO
4 0        YES
4 4        NO
0 4        YES
-1 2 5 2   NO
5 0 5 4
1 1 2 2
3 6 6 3
4 4 6 6
5 5 6 6
```

The sixth run lies on the diagonal line through a corner, but both its ends are beyond the corner, so nothing is shared.

## Understand The Problem

- The corners go counter-clockwise, so the inside is on the left of every wall.
- A run is a segment, not an endless line.
- Touching counts.

> **Note:** Only two things can keep a segment and a convex shape apart: the segment's own line, or the line of a wall.

## Coming Up With The Solution

### Example 1: a square of side 10

Take corners (0,0), (10,0), (10,10), (0,10) and the run from (12,5) to (20,5). Its line crosses the square, entering at the left wall and leaving at the right wall. Both ends are strictly outside the right wall, so the run misses.

**Why this example?** The line test alone says hit, and only the wall test corrects it.

### Brute force

For each run look at all corners and all walls. That is 450 million steps, too slow.

### Optimal

The wall directions are already sorted by angle. For the line's normal, binary search gives the farthest corner on each side. If both are on the same side, the answer is no. Otherwise, walking from the low corner to the high one, the side value only rises, so another binary search finds where it changes sign; do the same on the other chain. Test the few walls around each of these two places: the run misses exactly when one of them has both ends strictly outside. The extra neighbours cover a line through a corner or along a wall, and testing an extra wall can never give a false miss.

## Writing The Solution

Read the input, call `cableHits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cable-run-past-the-cold-enclos-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: Calling a run that lies on a wall line a hit without checking its ends.

**A separating line for a segment and a convex polygon is a wall or the segment itself.**
