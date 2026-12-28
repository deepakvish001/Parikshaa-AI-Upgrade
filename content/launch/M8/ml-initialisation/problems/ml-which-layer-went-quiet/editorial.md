## Problem

**From the gradient norm of every layer, find how fast the gradient grows on its way back and name the fault of each run.**

```text
Input                                               Output
1                                                   -1.00000000 vanishing 0
4 5                                                 0.00000000 dead 3
1.000e-04 1.000e-03 1.000e-02 1.000e-01 1.000e+00   1.00000000 exploding 0
2.000e+00 2.000e+00 0 2.000e+00 2.000e+00           0.00000000 healthy 0
1.000e+04 1.000e+03 1.000e+02 1.000e+01 1.000e+00
3.000e-01 3.000e-01 3.000e-01 3.000e-01 3.000e-01
```

Run 1 has the logarithms -4, -3, -2, -1, 0. The slope is 1, the growth is -1, and over 4 steps that makes -4, so it vanishes.

## Understand The Problem

- Growth is measured from the output towards the input, so it is minus the slope.
- Zeros take no part in the line, but the other layers keep their numbers.
- A zero counts as a dead layer only after an alive layer with a smaller number.

> **Note:** Zeros at the input end are no sign of a broken layer. The gradient became so small on its way that nothing was left for the first layers.

## Coming Up With The Solution

### Example 1: a run of four layers with a hole

The norms are 100, 0, 1, 1. The points are (1, 2), (3, 0), (4, 0). The means are 8/3 and 2/3. The slope is about -0.71, so the growth is about 0.71. Layer 2 is 0 and layer 1 is alive: dead, layer 2.

**Why this example?** It shows that the growth is still reported for a dead run.

### Brute force

For each run collect the alive points in a list and work out the sums. This is right, and slow only because Python walks over each number.

### Optimal

Make a table of 1 and 0 for alive and dead and multiply it into every sum over a row. All lines are fitted at once. A running "or" from the left finds the holes. Then pick the first rule that fits for all runs together.

## Writing The Solution

Read the input, call `read_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(runs · L) and the extra space is O(runs · L).

Common mistake: Adding a tiny number to avoid the logarithm of 0. The dead layer then pulls the whole line towards itself.

**Powers of ten become a straight line once you take the logarithm.**
