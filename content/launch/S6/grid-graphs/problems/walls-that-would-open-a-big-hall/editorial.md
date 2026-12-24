## Problem

**Count the walls whose removal, one at a time, creates a hall of at least `k` tiles.**

```text
Input   Output
2 4 4   1
..#.
###.
```

The two halls have 2 tiles each. The wall between them joins both, giving 2 + 2 + 1 = 5. The other walls touch only one hall and give 3.

## Understand The Problem

- Each wall is judged on the original plan, never after other walls are broken.
- The broken tile itself counts.
- A wall with no hall beside it gives a hall of 1 tile.

> **Note:** The answer is a number of walls, not a size.

## Coming Up With The Solution

### Example 1: one hall seen from two sides

Take the rows `..` and `#.` with `k = 4`. The three floor tiles are one hall. The wall touches it above and on the right, but it is the same hall, so the new size is 1 + 3 = 4. The answer is 1. Counting the hall twice would give 7.

**Why this example?** It is the smallest plan on which adding the four sides blindly goes wrong.

### Brute force

Break each wall and search its hall again. With about 50000 walls beside a hall of 50000 tiles, that is billions of steps.

### Optimal

Breaking one wall does not change the halls elsewhere. So find every hall once, give its tiles one label and store its size. Then visit each wall, look at the labels on its four sides, keep only different ones, add their sizes and 1, and compare with `k`. Labelling takes one pass and every wall then costs a few steps.

## Writing The Solution

Read the input, call `goodWalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:walls-that-would-open-a-big-ha-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: adding the size of the same hall twice because it touches the wall on two sides.

**Do the heavy search once, then answer each what-if from the labels.**
