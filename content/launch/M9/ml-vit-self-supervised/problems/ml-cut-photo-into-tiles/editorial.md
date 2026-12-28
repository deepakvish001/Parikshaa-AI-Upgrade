## Problem

**Cut a photo into tiles laid out as rows in a fixed order, and put such rows back into a photo.**

```text
Input                        Output
2                            1 2 3 7 8 9
cut 2 6 1 2 3                4 5 6 10 11 12
1 2 3 4 5 6 7 8 9 10 11 12   1 3
join 4 2 1 2 1               2 4
1 2 3 4 5 6 7 8              5 7
                             6 8
```

The left tile takes columns 1 to 3 of both pixel rows, so its token is 1 2 3 and then 7 8 9; the right tile gets the rest.

## Understand The Problem

- A token holds whole pixels: the channels of one pixel are always neighbours.
- `N` counts tiles and `L` counts the numbers in one tile, so `N · L = H · W · C`.
- Joining is the exact reverse: joining what you cut gives the same photo.

> **Note:** A vision transformer starts with this step. A photo of 224 by 224 with tiles of 16 by 16 becomes 196 tokens of 768 numbers.

## Coming Up With The Solution

### Example 1: a strip of two tiles

The photo has rows 1 2 3 4 and 5 6 7 8, and tiles are 2 by 2. The five axes are tile row 1, row inside 2, tile column 2, column inside 2, channel 1. The left tile reads 1 2 from the first pixel row and 5 6 from the second. The right tile reads 3 4 and 7 8. The tokens are 1 2 5 6 and 3 4 7 8.

**Why this example?** A plain reshape would give 1 2 3 4 as the first token, a run of a pixel row and not a tile.

### Brute force

Copy the numbers one by one with nested loops over tiles, rows, columns and channels. It is right, but in Python every number costs a loop step.

### Optimal

Memory holds the photo in the order tile row, row inside, tile column, column inside, channel. A reshape gives these five their own axes without moving anything. A token needs the tile column before the row inside, so swap those two axes and flatten the last three. When joining, the tokens already have the grid axes first; the same swap puts them back into photo order.

## Writing The Solution

Read the input, call `cut_tiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H W C) and the extra space is O(H W C).

Common mistake: Calling reshape alone. The shape comes out right, so no error is shown, but the numbers come from the wrong places.

**Reshape names the axes, transpose moves them, and only then may you flatten.**
