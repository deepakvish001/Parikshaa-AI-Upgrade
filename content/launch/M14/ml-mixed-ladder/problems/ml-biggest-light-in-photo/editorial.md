## Problem

**Group the lit pixels that hang together, count the groups, and find where the biggest one shines.**

```text
Input       Output
2           2 3 1.050000 3.600000
3 5 5       0 0 -1.000000 -1.000000
0 9 0 0 7
6 0 0 0 5
0 0 0 8 0
1 3 3
2 2 2
```

The 7 and the 8 do not touch, but both touch the 5, so all three are one lamp.

## Understand The Problem

- Lit means at the level or above it.
- A corner is enough to touch.
- The centre need not be a pixel, and need not even lie on the lamp.

> **Note:** The level decides a lot. Too low, and noise glues lamps together; too high, and a soft lamp falls into pieces.

## Coming Up With The Solution

### Example 1: a photo of two rows

Rows `4 0 0 2` and `0 8 0 4` with level 2. Reading starts at (0, 0) and picks up (1, 1) by its corner: size 2. Then (0, 3) picks up (1, 3): size 2. A tie, so the first wins. Its row is 8 / 12 = 0.667 and its column 8 / 12 = 0.667, close to the bright 8.

**Why this example?** It has a corner, a tie and a centre that leans, all in eight pixels.

### Brute force

Let neighbours copy the smallest number until nothing moves. In a long winding lamp one number needs thousands of rounds.

### Optimal

Walk through the photo once. At a lit pixel that nobody has seen, start a list with it. Go along the list; each pixel adds its unseen lit neighbours at the end and marks them at once. Every pixel enters one list one time. Keep the longest list and compute its weighted mean.

## Writing The Solution

Read the input, call `count_lamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows * cols) and the extra space is O(rows * cols).

Common mistake: Letting an index of -1 look at the last column. A frame of dark pixels makes that impossible.

**Mark a pixel when you add it, not when you visit it, and none is counted twice.**
