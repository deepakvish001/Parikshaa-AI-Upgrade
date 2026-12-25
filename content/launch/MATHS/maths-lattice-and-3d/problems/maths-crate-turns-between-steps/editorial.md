## Problem

**For each question, find where a point goes under the turns l to r.**

```text
Input       Output
4 2         1 -3 2
XYzX        -3 1 -2
1 1 1 2 3
1 4 1 2 3
```

The stretch 1..1 is the single turn X, giving (1, -3, 2). The stretch 1..4 ends at (-3, 1, -2).

## Understand The Problem

- The axes stay fixed in the shed.
- Turns are applied in the order of the string.
- Each question starts with a fresh crate.

> **Note:** A quarter turn only swaps coordinates and changes signs, so numbers never grow.

## Coming Up With The Solution

### Example 1: two turns, two orders

Take the point (1, 0, 0). X leaves it at (1, 0, 0) and then Y sends it to (0, 0, -1). The other way, Y gives (0, 0, -1) and then X gives (0, 1, 0).

**Why this example?** The same two letters give two different places.

### Brute force

Replay the letters of the stretch for each question. That is up to 2·10^9 turns.

### Optimal

Keep P[i], the combined turn of the first i letters, as the images of the three axis arrows. Turning each image by the next letter gives P[i+1]. The turns l..r equal P[r] after the inverse of P[l-1]. The images are perpendicular arrows of length 1, so the inverse is found by three dot products. Each question is O(1).

## Writing The Solution

Read the input, call `finalSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-crate-turns-between-step-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: counting turns per axis, or undoing after applying.

**For things that do not commute, prefix products still work if you undo on the right side.**
