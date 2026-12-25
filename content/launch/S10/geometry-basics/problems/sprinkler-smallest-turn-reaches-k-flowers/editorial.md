## Problem

**Find the first plant from which the smallest anticlockwise turn covers at least k plants.**

```text
Input   Output
4 2     1
5 0
4 4
0 3
-7 0
```

Two plants are needed, so each start turns to its next neighbour. The turns are 45, 45, 90 and 180 degrees. Plants 1 and 2 give the same least turn, so the answer is 1.

## Understand The Problem

- The turn starts exactly on a plant and goes anticlockwise only.
- Plants at the start and at the end are watered.
- Plants on one ray get water together.

> **Note:** Only the angle matters, never the distance.

## Coming Up With The Solution

### Example 1: four plants on the axes and one extra

Put plants at angles 0, 90, 100 and 270 degrees and let k be 2. From 0 the next plant is 90 away, from 90 it is 10, from 100 it is 170, and from 270 it is 90 back to 0. The least is 10, from the plant at 90.

**Why this example?** It shows the circle: the last start wraps back to the first plant.

### Brute force

For each first plant, compute the angle to every plant, sort these and read the k-th. With 30000 plants that is 900 million angles.

### Optimal

Sort the plants by angle using the half plane and the cross product. A smallest turn from a start covers that start and the next k - 1 plants in this circular order, provided the start is the first plant of its direction (and with smallest number there). Its angle is the pair (dot, cross) of start and end. Compare these pairs the same way as directions. The products reach about 4 times 10^24, so use 128-bit integers or big integers.

## Writing The Solution

Read the input, call `bestFlower`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sprinkler-smallest-turn-reache-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping the angle as a difference of two atan2 results. Two equal turns at different places of the circle can differ in the last digit, and two different turns can look equal.

**An angle is the pair (dot, cross), and pairs compare exactly.**
