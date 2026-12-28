## Problem

**Measure every slope of a loss by calling it, and name the claimed slopes that do not agree.**

```text
Input             Output
1                 0.000000 0.500000
1 2 0 0.01 0.01   1 1
1 1
4 4
1
1 2
```

The loss is (x1 + 2·x2 − 1) squared. Its slopes at (1, 1) are 4 and 8, and the second claim says 4.

## Understand The Problem

- Only one number of the point moves between the two calls.
- The error is a share of the larger slope, so big and small slopes are judged alike.
- An error equal to `tol` still passes.

> **Note:** A measured slope is not exact either; with a large h it bends away from the true one.

## Coming Up With The Solution

### Example 1: slopes of very different sizes

Claims 200 and 0.02, measured 200.1 and 0.04. The plain differences are 0.1 and 0.02, so the first looks worse. The relative errors are 0.0005 and 0.5: the second is the wrong one.

**Why this example?** A plain difference would name the wrong coordinate here.

### Brute force

For this known loss the measured slope can be written on paper. That works for one loss only; a checker must work for any.

### Optimal

Make a float copy of the point. For each coordinate remember its value, set it to value plus h, call, set it to value minus h, call, and put the value back. That is 2d calls. Then divide the differences by the largest of both slopes and 0.001. The floor keeps two zeros from giving 0 / 0.

## Writing The Solution

Read the input, call `inspect_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) calls of the loss and the extra space is O(d).

Common mistake: Copying an integer array as it is. Then 2 + 0.01 is stored as 2, and every measured slope is wrong.

**Two calls a coordinate, a relative error with a floor, and never touch the caller's point.**
