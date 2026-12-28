## Problem

**Find and repair the faults in a program that turns pairs of plain draws into errors with a given mean and spread.**

```text
Input               Output
2                   -1.665109222 -1.665109222
2 0.0 2.0           5.000000000 5.000000000 6.517427129
0.500000
0.625000
3 5.0 1.0
0.000000 0.900000
0.300000 0.125000
```

With u = 0.5 the distance is √(2 · 0.693147) = 1.177410. A turn of 0.625 is 225 degrees, whose cosine and sine are both -0.707107. That gives -0.832555 twice, and sd 2 doubles it.

## Understand The Problem

- The first draw decides only the distance, the second only the direction.
- A draw of 0 is allowed and means the centre.
- The mean moves a bell; the sd must not touch it.

> **Note:** The bell curve's chance formula cannot be read backwards with simple functions. For the distance of a point with two such coordinates it can, and that is why the draws come in pairs.

## Coming Up With The Solution

### Example 1: three faults, three symptoms

Try u = 0.36, v = 0.75, mean 10, sd 2. The distance is √(-2 log 0.64) = 0.945. Three quarters of a turn points down: x is 0 and y is -0.945. The errors are 10 and 8.11.

**Why this example?** Here all three faults show: y must be negative, the distance is not 1.43, and the middle stays 10.

### Brute force

Search each distance by halving a range, about 100 steps for one pair. It needs no formula, so it is a good check of the repaired one.

### Optimal

Each symptom leads to one line. Never below 0: `np.pi * v` is half a turn, so use 2π. `inf`: the log of u breaks at 0, and the plan asks for the log of 1 - u. The moving middle: the sum of mean and error was multiplied by sd, so multiply first and add later.

## Writing The Solution

Read the input, call `rain_errors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Hiding the `inf` by replacing 0 with a tiny number. The crash is gone but a draw of 0 now lands far out.

**Repair the cause that the plan names, not the value that looks odd.**
