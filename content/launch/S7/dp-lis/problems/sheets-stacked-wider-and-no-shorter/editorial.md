## Problem

**Stack as many boards as possible, each lower board strictly wider and at least as tall.**

```text
Input   Output
5       3
6 7
2 3
4 3
4 5
9 6
```

(2,3) goes under nothing, (4,5) can sit below it, and (6,7) below that. No fourth board fits.

## Understand The Problem

- You may pick the boards in any order.
- Boards cannot be turned.
- Width must grow strictly, height may stay equal.

> **Note:** Sorting by width fixes the order of the stack, so only the heights remain to choose.

## Coming Up With The Solution

### Example 1: two boards of one width

Take (1,2), (3,4), (3,6), (5,6). Width 1 gives length 1. Both width-3 boards are measured against it, giving 2 each. Board (5,6) follows (3,4) or (3,6) for a stack of 3.

**Why this example?** The two width-3 boards could chain by height, but their widths are equal.

### Brute force

Try every set of boards after sorting. It doubles with every board.

### Optimal

Sort by width. Now we need heights that never go down, taken from different widths. Keep the smallest last height for each stack size. For one width, first find where each of its boards would land, and only then write them in. Binary search makes it fast.

## Writing The Solution

Read the input, call `tallestStack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sheets-stacked-wider-and-no-sh-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: the usual trick of sorting equal widths from tall to short. With equal heights allowed, two identical boards still chain.

**Delay the update when items of one group must not use each other.**
