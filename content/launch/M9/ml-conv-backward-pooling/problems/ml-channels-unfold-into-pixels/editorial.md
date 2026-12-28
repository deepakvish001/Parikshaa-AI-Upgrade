## Problem

**Repair the step that turns groups of channels into blocks of pixels, and the step that goes back.**

```text
Input            Output
1                1 2 1 4
up 1 2 1 2 1 2   1 3 2 4
1 2              5 7 6 8
3 4
5 6
7 8
```

Colour 0 must use channels 0 and 1. The starter uses channels 0 and 2 and prints 1 5 2 6 instead of 1 3 2 4.

## Understand The Problem

- `up` turns `C · rh · rw` channels into `C` channels of larger pictures.
- `down` is the exact way back and keeps every number.
- The rows and the columns have their own factors.

> **Note:** A round trip only shows that two functions undo each other. It says nothing about the order in between, so test each way against numbers worked out by hand.

## Coming Up With The Solution

### Example 1: one pixel, two colours

Eight channels hold 0 to 7 at one pixel, with `rh = rw = 2`. Colour 0 must become the rows 0 1 and 2 3, colour 1 the rows 4 5 and 6 7. The starter gives colour 0 the rows 0 2 and 4 6.

**Why this example?** Each number is its own channel number, so a wrong order can be read off at once.

### Brute force

Copy number by number with the rule. This is right and a good test, but it is a slow Python loop over all pixels.

### Optimal

In the rule the colour counts slowest, then `i`, then `j`. A reshape puts the slowest part first, so the channel axis must be split as (C, rh, rw). Then place `rh` behind `H` and `rw` behind `W` with a transpose, and join. The way back splits rows into (H, rh) and columns into (W, rw), and brings the axes to the order C, rh, rw, H, W.

## Writing The Solution

Read the input, call `to_pixels` or `to_channels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N · C · rh · rw · H · W) and the extra space is O(N · C · rh · rw · H · W).

Common mistake: Splitting as (rh, rw, C). The shape fits and one colour looks right, so nothing warns you.

**A reshape that fits is not yet a reshape that is right: say which part counts fastest.**
