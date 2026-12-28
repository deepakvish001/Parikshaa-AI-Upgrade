## Problem

**Let every tile attend only to the tiles of its own piece, with a learned bias for each distance.**

```text
Input     Output
1         2.000000
2 4 1 1   4.500000
2 2 0 1   4.500000
1         8.500000
2         2.000000
4         4.500000
8         4.500000
3         8.500000
5
7
9
0
0
1
0 0 0
0 0 0
0 0 0
```

With a shift of one column the four columns split into pieces of 1, 2 and 1 columns, and with zero scores each output is the mean of its piece.

## Understand The Problem

- The fences are given by the shift, not by the border of the photo.
- The bias depends on the asking tile minus the answering tile.
- Outputs come back in the order of the photo.

> **Note:** The work per tile is the size of a window, whatever the size of the photo. That is why such models can read large images.

## Coming Up With The Solution

### Example 1: eight columns, window 4, shift 1

The fences stand left of columns 1 and 5. The pieces are column 0, columns 1 to 4 and columns 5 to 7. Moved left by one, the row reads 1 2 3 4, 5 6 7 0. The second block holds two pieces, so 0 may not talk to 5, 6 and 7.

**Why this example?** It shows that the small pieces always fit together into whole blocks: a piece of 1 and a piece of 3 make 4.

### Brute force

For each tile walk through its piece and do one softmax. At the largest size that is 4096 tiles with 64 partners and 8 numbers, over two million multiplications and as many steps around them in Python.

### Optimal

Number the pieces, then roll the tokens and the numbers up and left by the shift. Reshape both into blocks of one window. Now one batched product gives all scores; the bias table is read with the differences of the places in a block, the same for all blocks. Put minus infinity where the piece numbers differ, take a stable softmax, mix the values, undo the blocks and roll back.

## Writing The Solution

Read the input, call `fenced_attention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H W mh mw d) and the extra space is O(H W mh mw).

Common mistake: Rolling without the ban on mixed pairs. The shapes are right and the numbers look fine, but the left edge of the photo listens to the right edge.

**Roll, forbid, attend, roll back: four small steps, and no border piece needs its own code.**
