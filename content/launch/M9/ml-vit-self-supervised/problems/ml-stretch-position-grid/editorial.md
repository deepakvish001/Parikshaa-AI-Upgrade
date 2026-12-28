## Problem

**Resize the grid part of a position table to a new number of tile rows and columns and keep the class row.**

```text
Input       Output
2           99.000000
1 2 1 3 1   10.000000
99          15.000000
10          20.000000
20          -5.000000
2 2 1 3 1   6.000000
-5          12.000000
0           18.000000
6
12
30
```

Three new tiles over two old ones: the outer two read past the old centres and are held at 10 and 20, the middle one reads halfway, 15.

## Understand The Problem

- Row 0 belongs to the class token and takes no part in the mixing.
- A tile centre lies half a tile away from the tile's edge; that is where both halves in the formula come from.
- Rows and columns may change by different factors.

> **Note:** This is why a model trained on small photos can start on larger ones. The usual advice is a short extra training afterwards.

## Coming Up With The Solution

### Example 1: three places become two

Old positions 6, 0, 12 in one row, new width 2. New column 0 reads at 0.5 · 1.5 − 0.5 = 0.25, so it gets 0.75 · 6 + 0.25 · 0 = 4.5. New column 1 reads at 1.5 · 1.5 − 0.5 = 1.75 and gets 0.25 · 0 + 0.75 · 12 = 9.

**Why this example?** Without the two halves the places would be 0 and 1.5, which leans to the left.

### Brute force

Loop over all new tiles and mix four rows of `D` numbers for each. It is right, but every number costs a Python step.

### Optimal

The row places depend only on `i`, the column places only on `j`. Compute both lists at once, limit them, round down and keep the fractions. Mix the old rows with the row fractions first, which gives a grid of `nh` by `gw`; then mix its columns. Multiplying out the two steps gives exactly the four terms of the statement. For a place on the last row the next index would be outside, so limit it; its share is 0.

## Writing The Solution

Read the input, call `stretch_positions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((gw + nw) nh D) and the extra space is O(nh nw D).

Common mistake: Stretching the whole table as one long list, class row included. The end of one tile row then mixes with the start of the next.

**Resize the places, not the list.**
