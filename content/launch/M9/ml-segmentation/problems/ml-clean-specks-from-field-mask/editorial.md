## Problem

**Run a string of erosions and dilations on a mask with a given element, anchor and outside value.**

```text
Input              Output
2                  01100
2 5 1 2 0 0 0 ED   00000
01101              0000
00100              0100
11                 0010
3 4 2 2 0 1 0 D
0000
0010
0000
10
01
```

Only the pair of neighbours in the first row can hold the two-cell element, so only that pair is left after the opening.

## Understand The Problem

- Erosion asks for all 1 cells of the element, dilation needs just one.
- The outside value is the same before every step; a step never changes it.
- Each step reads the finished result of the step before it.

> **Note:** With an anchor on a 0 cell, dilation may leave the original pixel empty. That is allowed: the element then also moves the shape.

## Coming Up With The Solution

### Example 1: a gate post

Mask row 0 1 1 1 0 with element 1 1, anchor on its left cell, outside 0. Erosion gives 0 1 1 0 0: a pixel stays when its right neighbour is 1. Dilation then paints each 1 and its right neighbour: 0 1 1 1 0, the old row.

**Why this example?** Reading the right neighbour in both steps would give 1 1 1 0 0, a post that has moved.

### Brute force

Check each pixel against each element cell. With 400,000 pixels, 195 cells and 4 steps that is over 300 million checks, far too many for a Python loop.

### Optimal

Turn the loops around. For one element cell, all pixels look the same distance away, so the whole question is one shifted copy of the mask. Pad the mask with the outside value, take a slice for every 1 cell, and join the slices with AND or OR. Python then loops only over the few element cells.

## Writing The Solution

Read the input, call `clean_mask`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps * H * W * k) in fast array steps, where k is the number of 1 cells, and the extra space is O(H * W).

Common mistake: Using the same shift for both steps. A symmetric element hides this; an L shape or an anchor in a corner does not.

**Move the whole mask once per element cell, not the element once per pixel.**
