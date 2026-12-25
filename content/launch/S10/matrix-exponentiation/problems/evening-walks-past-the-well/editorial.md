## Problem

**Count walks of exactly `L` paths from `s` to `t` that stand on plot `w` at least once.**

```text
Input         Output
3 4 4 1 1 3   3
1 2
2 1
1 3
3 1
```

There are 4 walks from plot 1 back to plot 1 in 4 moves. Only one of them never goes to plot 3, so 3 are good.

## Understand The Problem

- A walk is a list of paths, so two paths with the same ends give two different walks.
- Touching the well at the start or the end counts.
- `L` can be far too large to walk step by step.

> **Note:** Entry `(i, j)` of the path matrix raised to the power `L` is the number of walks of `L` paths from `i` to `j`.

## Coming Up With The Solution

### Example 1: a loop and a side plot

Plot 1 has a loop, and there are paths 1 to 2 and 2 to 1. In 2 moves from 1 back to 1 there are two walks, and only the one through plot 2 touches a well at plot 2.

**Why this example?** It shows the subtraction: all walks, then those that stay away.

### Brute force

Move one path at a time and remember whether the well was seen. This costs `O(L · m)`, impossible for `L` near 10^18.

### Optimal

Build the matrix of path counts and take its power `L` by squaring. Build a second matrix with the row and column of `w` set to zero, so no walk can touch the well, and take the same power. Subtract the two entries and add the modulus before taking the remainder.

## Writing The Solution

Read the input, call `countWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:evening-walks-past-the-well-run]]

The time complexity is O(n^3 · log L) and the extra space is O(n^2).

Common mistake: clearing only the paths that leave the well. A walk could still end there.

**For at least once, count everything and remove the never.**
