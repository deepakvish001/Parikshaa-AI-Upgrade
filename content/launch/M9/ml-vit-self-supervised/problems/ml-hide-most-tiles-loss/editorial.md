## Problem

**Hide the tiles with the largest noise, rebuild the token table in photo order, and score the guesses on hidden tiles only.**

```text
Input               Output
1                   1 0 1 0
4 2 2 1             2.817093
0.8 0.1 0.5 0.2
1 3 10 10 0 4 7 5
1 2
0.5
1 -1
```

Tiles 1 and 3 stay, their rows 1 and 2 go back to those places, and the two hidden tiles have errors 2.123 and 3.511.

## Understand The Problem

- `enc` is ordered by noise, so its row 0 belongs to the tile with the smallest noise.
- All hidden tiles share one row; only their neighbours make their guesses differ.
- A flat tile has variance 0; the small number under the root keeps its target at 0.

> **Note:** Hiding about three quarters makes the task hard enough to learn from, and the encoder is cheap because it reads only one quarter.

## Coming Up With The Solution

### Example 1: three tiles in a circle

Noise 0.3, 0.1, 0.2 with keep 3 gives the order 1, 2, 0. The rows of `enc` are a, b, c. Row a goes to place 1, b to place 2, c to place 0, so the table is c, a, b. Reading the rows with the order itself would give b, c, a.

**Why this example?** With three tiles in a circle the order and its reverse differ; with a swap of two they are the same, and the mistake stays hidden.

### Brute force

Go tile by tile, find its rank, its neighbours, its guess and its error with loops. It is right, but slow for 20000 tiles.

### Optimal

A stable argsort gives the tile numbers in the order of noise. Fill a table with `hole` and assign `enc` to the first `keep` places of that order: writing to places undoes the sort. Add the table shifted by one both ways and divide by 3, or 2 at the ends, or 1 for a single tile. Normalise every tile by its own mean and variance, and average the errors where the mark is 1.

## Writing The Solution

Read the input, call `hidden_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N log N + N d P) and the extra space is O(N (d + P)).

Common mistake: Using the order to read where it should be used to write. The shapes agree, so only the numbers tell.

**Sort to choose, write back to restore, and count only what was hidden.**
