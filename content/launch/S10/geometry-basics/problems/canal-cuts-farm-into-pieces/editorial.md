## Problem

**Count the pieces of a simple polygon after removing the line y = 0.**

```text
Input   Output
8       3
0 -2
6 -2
6 2
4 2
4 -1
2 -1
2 2
0 2
```

The line meets the boundary at x = 0, 2, 4 and 6. Inside stretches are from 0 to 2 and from 4 to 6, so there are 2 cuts and 3 pieces.

## Understand The Problem

- The canal is an endless line, not a segment.
- Walking through a corner or along a side does not count as being inside.
- The farm has no holes.

> **Note:** In a simple polygon, every inside stretch of a line separates the shape once.

## Coming Up With The Solution

### Example 1: a tooth and a notch

Suppose the boundary meets the line at x = 1 (crossing), at x = 4 (only touching) and at x = 9 (crossing). Going right, we are outside, then inside after 1. At 4 the stretch ends and a new one begins, still inside. At 9 we leave. There are two inside stretches, so 3 pieces.

**Why this example?** A touching point does not change inside and outside, but it does split the stretch.

### Brute force

Take every point where the line meets the boundary. For each gap between neighbours, test its middle with a ray. That is one full pass over the sides for every gap.

### Optimal

Start the walk at a corner that is not on the line. A run of corners on the line is one group, placed at its smallest x; it swaps inside and outside only if the corners before and after it are on different sides. A side that jumps from one side to the other is a group of its own, at `x = cross(P, Q) / (yQ - yP)`. The groups do not overlap. Sort them, and for each group first add one piece if we are inside, then swap if needed. Compare fractions by cross multiplication; 64 bits are enough.

## Writing The Solution

Read the input, call `countPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canal-cuts-farm-into-pieces-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting crossing sides in pairs. It cannot see a corner that touches the line from inside the farm.

**Count inside stretches, not crossings.**
