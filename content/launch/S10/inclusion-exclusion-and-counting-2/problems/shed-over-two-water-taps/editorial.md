## Problem

**Count the positions of an a by b shed that cover at least two taps.**

```text
Input       Output
4 3 2 2 3   3
2 2
3 2
3 3
```

The pairs of taps give 2, 1 and 2 positions, and all three taps fit in 1. So the answer is 5 - 2 · 1 = 3.

## Understand The Problem

- A position is fixed by the lower left cell of the shed.
- The shed must stay inside the plot.
- There are at most 16 taps.

> **Note:** The answer can be billions, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: two taps next to each other

Take a row of 6 cells, a shed 3 wide, and taps in columns 3 and 4. Lower left columns 1 to 4 are allowed. Tap 3 wants columns 1 to 3, and tap 4 wants 2 to 4. Their overlap is columns 2 and 3, so the answer is 2.

**Why this example?** It shows that one tap gives a whole range of positions, and a pair gives the overlap.

### Brute force

Try every position and count its taps. A plot of 10^5 by 10^5 has 10^10 positions.

### Optimal

The lower left cells that cover tap (x, y) are columns x - a + 1 to x and rows y - b + 1 to y, cut to the plot. A set of taps is covered by the overlap of these rectangles, which is one more rectangle, built from a smaller set in one step. A position with m taps is in C(m, s) sets of size s. With weight (-1)^s · (s - 1) for s ≥ 2 these add to exactly 1 for every m ≥ 2, and to nothing for m < 2.

## Writing The Solution

Read the input, call `countSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shed-over-two-water-taps-run]]

The time complexity is O(2^k) and the extra space is O(2^k).

Common mistake: adding only the pairs. A position with three taps is then counted three times.

**For "at least two", size s weighs s - 1 with alternating sign.**
