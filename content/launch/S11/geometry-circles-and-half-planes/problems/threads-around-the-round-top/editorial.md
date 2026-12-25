## Problem

**Count the pairs of outside points whose segment does not pass through a disc.**

```text
Input   Output
4 5     2
6 0
-6 0
0 6
6 8
```

The nail (6, 8) is high and to the right, and sees a part of the rim that both (6, 0) and (0, 6) also see. No other two nails share any part.

## Understand The Problem

- Touching the rim is allowed.
- Nails do not block each other.
- The answer can reach about 5 · 10^9, so it needs a 64-bit integer.

> **Note:** Checking the line instead of the segment rejects nails that stand behind one another.

## Coming Up With The Solution

### Example 1: two nails on the same side and one opposite

Take radius 2 and nails (4, 0), (5, 1) and (−4, 0). The first two see almost the same right part of the rim, so their arcs meet and they can be tied. The third sees only the left part, around half a turn. Its arc meets neither, so the answer is 1.

**Why this example?** It shows that the arcs decide everything, also when one arc lies inside the other.

### Brute force

For every pair, find the point of the segment closest to the centre, with integers. That is exact but about 5 billion pairs.

### Optimal

A nail at distance d sees the rim points whose tangent line has the nail on its far side. They form the arc with half width `acos(R/d)` around the nail's direction. If two nails see a common rim point, both are on the far side of its tangent, so the thread is too. If the thread misses the disc, some tangent line separates it from the disc, so both see that point. Now count meeting arcs. Each is shorter than half a turn, so of two meeting arcs exactly one start lies inside the other, unless the starts are equal. Sort the starts, add copies one turn before and after, and binary search.

## Writing The Solution

Read the input, call `countThreads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:threads-around-the-round-top-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting arcs that cross angle zero, losing touching arcs through rounding, or counting equal starts twice.

**A segment misses a disc when both ends can see one common point of the rim.**
