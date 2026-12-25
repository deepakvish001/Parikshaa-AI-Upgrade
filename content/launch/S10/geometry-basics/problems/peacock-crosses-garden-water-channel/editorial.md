## Problem

**Count how many times the walk really moves from one side of the channel to the other.**

```text
Input      Output
0 0 10 0   2
6
1 2
3 0
4 -1
5 0
6 -3
8 4
```

The sides of the six points are left, on, right, on, right, left. Ignoring the points on the channel gives left, right, right, left, which changes twice.

## Understand The Problem

- `A` and `B` only fix the line. The channel does not stop at them.
- A point on the channel has no side.
- A step can end on the channel, so one step alone does not tell you about a crossing.

> **Note:** Crossing is a property of the whole walk, not of one step.

## Coming Up With The Solution

### Example 1: a touch and a real crossing

Let the channel be the x-axis and the points be (0,3), (1,0), (2,3), (3,0), (4,-3). The sides are +1, 0, +1, 0, -1. Without the zeros we get +1, +1, -1. There is one change. The first visit to the channel was only a touch.

**Why this example?** It has both kinds of zero: one that returns and one that passes through.

### Brute force

For every point off the channel, collect the sides of all earlier points off it and compare with the last one. A walk of 40000 points needs about 800 million checks, far too slow.

### Optimal

The cross product of `B - A` and `P - A` is positive on one side, negative on the other and zero on the line. Go through the points once. Keep `last`, the latest non-zero sign. When a new non-zero sign is the opposite of `last`, add one. The values are at most 8 times 10^18, so 64-bit integers are exact.

## Writing The Solution

Read the input, call `countCrossings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:peacock-crosses-garden-water-c-run]]

The time complexity is O(n) and the extra space is O(1) extra.

Common mistake: testing each step on its own, or computing the cross product with decimals. A double keeps about 16 digits and can report zero for a point that is not on the line.

**Remember the last side that was not zero.**
