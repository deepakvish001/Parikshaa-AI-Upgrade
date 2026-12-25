## Problem

**Find the diagonal cut whose two pieces have the closest numbers of integer points strictly inside.**

```text
Input   Output
4       4
0 0
7 0
5 4
0 3
```

The plate has 16 inner points. Either diagonal has no integer point between its ends and splits them as 10 and 6, so the answer is 4.

## Understand The Problem

- Corners come counterclockwise, so the shoelace sum is positive.
- Points on the cut and on the outer edges belong to no piece.

> **Note:** For integer corners, `area = inside + boundary / 2 - 1`. This is Pick's formula.

## Coming Up With The Solution

### Example 1: one piece of a square

Take the square with corners (0,0), (4,0), (4,4), (0,4). The diagonal makes a triangle with doubled area 16 and 12 boundary points, so it has (16 - 12) / 2 + 1 = 3 inner points. The whole square has 9, the diagonal burns 3, and 9 - 3 - 3 = 3 are left for the other piece.

**Why this example?** It shows that the points on the cut must be taken away from both pieces.

### Brute force

Try every cut and test every integer point around the plate. The plate can be 2 million wide, so there are trillions of points.

### Optimal

Keep prefix sums of the doubled area and of `gcd(|dx|, |dy|)` along the boundary. For the piece from corner i to corner j, let `v` be its doubled area minus the boundary points on its plate edges, plus 1. Pick's formula shows that the difference of the two pieces is `|v - total inside|`: the points on the diagonal cancel out. When j grows the piece grows, so `v` never falls. For each i move j forward until `v` reaches the target, and check that j and the one before. When i grows, j never needs to go back.

## Writing The Solution

Read the input, call `evenCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crane-saw-cut-drill-marks-run]]

The time complexity is O(n log W) and the extra space is O(n).

Common mistake: balancing the areas. Long edges with many integer points make the areas and the inner counts disagree.

**On lattice polygons, turn point counting into area and gcd, then look for monotonicity.**
