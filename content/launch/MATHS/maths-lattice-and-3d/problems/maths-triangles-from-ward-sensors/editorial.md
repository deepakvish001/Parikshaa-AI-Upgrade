## Problem

**Count the triples of sensors whose points are not on one line.**

```text
Input   Output
5       6
0 0
1 1
2 2
2 0
2 0
```

Five sensors give 10 triples. The diagonal (0,0), (1,1), (2,2) is one bad triple. The two sensors at (2,0) with any third sensor give three more. So 10 − 4 = 6.

## Understand The Problem

- Sensors are counted by number, not by position.
- Two sensors on one spot with any third are on a line.
- The answer fits in 32 bits, since C(1500,3) is about 5.6·10^8.

> **Note:** Never compare slopes as decimals. Use integer pairs.

## Coming Up With The Solution

### Example 1: a small line with a stack

Sensors at (0,0), (0,0), (1,1), (2,2). The spot (0,0) has weight 2. Two there with one later sensor gives 1·2 = 2 bad triples. One there with the two later spots on the same diagonal gives 2·1 = 2 more. All 4 triples are bad, so the answer is 0.

**Why this example?** It uses both kinds of bad triple that involve the anchor.

### Brute force

Test all triples with a cross product. For 1500 sensors that is 5.6·10^8 tests.

### Optimal

Count bad triples and subtract from C(n,3). Sort the distinct spots with their weights. Every line has one smallest spot, so count each bad triple there. With weight w at the anchor and R sensors on later spots: three at the anchor give C(w,3), two at the anchor give C(w,2)·R. With one at the anchor, the other two must be in the same direction; while adding a spot of weight u to a group holding s sensors, add w·(s·u + C(u,2)). The reduced direction (dx/g, dy/g) has a positive first nonzero part, so each line has one key.

## Writing The Solution

Read the input, call `countTriangles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-triangles-from-ward-sens-run]]

The time complexity is O(n² log C) and the extra space is O(n).

Common mistake: treating sensors on one spot as separate points and dividing by zero or losing triples.

**Fix one point, group by direction, count in pairs.**
