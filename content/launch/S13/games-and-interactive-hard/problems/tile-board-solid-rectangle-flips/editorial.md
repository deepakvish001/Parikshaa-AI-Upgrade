## Problem

**Count the rectangles that the first player can turn over and then surely win.**

```text
Input   Output
3 4     2
..##
...#
...#
```

The four black tiles are worth 1, 4, 8 and 4, together 1 XOR 4 XOR 8 XOR 4 = 9. Two rectangles bring this to 0: row 2 with columns 2 to 4, and rows 1 to 3 with columns 2 to 4.

## Understand The Problem

- Only the bottom right tile must be black; the others may show any colour.
- All tiles of the rectangle are turned, not only its corners.
- The count is about first moves, not about whole games.

> **Note:** The game ends because the last changed tile in reading order always goes from black to white.

## Coming Up With The Solution

### Example 1: one row only

Take one row with a black tile in column 2 alone. You can turn columns 2 to 2 and leave nothing, or columns 1 to 2 and leave a black tile in column 1, which is worth 1. So column 2 is worth 2. Column 3 is worth 1 again.

**Why this example?** It shows the pattern 1, 2, 1, 4, 1, 2, 1, 8: the largest power of two in the column number.

### Brute force

Compute the values from the definition and try all rectangles. On a full board of 255 by 255 this is about a billion rectangles.

### Optimal

A rectangle is a row segment combined with a column segment. For such a pair of games the value of a tile is the nim product of the two line values. Let `T` be the XOR over all black tiles. A move that changes the rows by `p` and the columns by `q` changes the board by the nim product of `p` and `q`, so it wins exactly when this product is `T`. The XOR of the line values `1..x` is the Gray code of `x`, so a segment after `s` up to `x` gives `gray(x) ^ gray(s)`. All starts give different numbers. Nim numbers below 256 form a field, so each `p` has one fitting `q`, and `q` has at most one start.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tile-board-solid-rectangle-fli-run]]

The time complexity is O(h² · w) and the extra space is O(h · w).

Common mistake: multiplying the values in the usual way. In nim, 2 times 2 is 3.

**Two games that act along rows and columns combine by nim multiplication, and a field lets you divide.**
