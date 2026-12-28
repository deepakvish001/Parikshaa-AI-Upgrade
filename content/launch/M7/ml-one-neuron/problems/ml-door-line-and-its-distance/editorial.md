## Problem

**For each point, find how far it is from the neuron's border, on which side it lies, and which point of the border is nearest.**

```text
Input          Output
2              2.000000 3.800000 -1.600000
3 2 -5.000     -1.000000 0.600000 0.800000
3.000 4.000    0.000000 1.000000 0.500000
5.000 0.000    0.000000 2.000000 -1.000000
0.000 0.000
1.000 0.500
1 2 3.000
0.000 0.000
2.000 -1.000
```

The score of (0, 0) is −5 and the weights have length 5, so the distance is −1. One step of length 1 along (0.6, 0.8) lands on (0.6, 0.8), where the score is 1.8 + 3.2 − 5 = 0.

## Understand The Problem

- The sign tells the side: plus is open, minus is shut.
- The nearest point always has score 0.
- Multiplying `w` and `b` by 10 changes the score but not the line, so the distances stay the same.

> **Note:** A score of 20 says nothing by itself. It is a large distance for short weights and a small one for long weights.

## Coming Up With The Solution

### Example 1: a small gate

Weights (0, 2), bias −6, point (4, 5). The score is 4, the length is 2, so the distance is 2. Going back 2 along (0, 1) gives (4, 3).

**Why this example?** This line is flat, at height 3, so you can check the answer on squared paper.

### Brute force

For each point find the step `z / (w · w)` along the weights, walk it, and measure the way. The cost is `n · d`.

### Optimal

Moving along the line never changes the score, so the shortest way off it runs along `w`. One unit in that direction raises the score by the length of `w`. So divide `w` and `b` by that length first. The score is then the signed distance, and `X - far[:, None] * unit` walks all points back together.

## Writing The Solution

Read the input, call `line_distance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n · d).

Common mistake: Subtracting the distance times `w` itself. Unless `w` has length 1, the point flies past the line or stops before it.

**Score divided by the length of the weights is distance.**
