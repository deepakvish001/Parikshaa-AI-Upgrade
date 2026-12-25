## Problem

**Turn a wedge of fixed angle around the origin so that as many whole segments as possible lie inside.**

```text
Input       Output
4 0 1       2
2 0 2 2
0 3 2 2
-1 1 -2 0
3 -1 0 -2
```

A 90 degree view starting at the x axis holds the snakes at 0 to 45 and 45 to 90 degrees.

## Understand The Problem

- A segment is inside when both ends are inside, because the wedge is convex.
- Both edges of the view count.
- Distance does not matter.

> **Note:** A segment whose line misses the camera covers an arc of less than 180 degrees.

## Coming Up With The Solution

### Example 1: three arcs on a clock face

Arcs cover 10 to 40, 30 to 80 and 350 to 20 degrees, and the view is 70 degrees. Starting at 350 it reaches 60: the first and third fit. Starting at 10 it reaches 80: the first two fit. The best is 2.

**Why this example?** It shows that a view may have to cross the zero direction.

### Brute force

Try each snake end as the start of the view and check all snakes: quadratic.

### Optimal

Write each snake as the arc from its clockwise end to the other, chosen with a cross product. A best view can be turned until it starts at an arc start. Sweep those starts in angle order, with every arc listed twice, one turn apart. Arcs that start before the view leave; arcs that end by the far edge enter. The far edge is the start times (c, d), exactly, so no floating point is needed.

## Writing The Solution

Read the input, call `bestView`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-camera-whole-snakes-in-v-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Comparing floating point angles, which breaks ties at the edges.

**Turn geometry around a point into intervals on a circle, and keep every comparison in integers.**
