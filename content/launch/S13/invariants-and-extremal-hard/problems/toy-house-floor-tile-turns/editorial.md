## Problem

**Turn 2 by 2 blocks of two tiles until the first floor becomes the second, at the smallest total cost.**

```text
Input   Output
3 4     14
LRLR
LRUU
LRDD
ULRU
DLRD
LRLR
1 5 2
3 4 6
```

The turned blocks are (2, 3), (1, 1), (1, 3) and (1, 2), each once. They cost 6 + 1 + 2 + 5 = 14.

## Understand The Problem

- Every tile covers one black and one white cell of a chess colouring.
- Each inner grid point is the middle of exactly one block.
- The order of turns is limited, because a block must hold two whole tiles.

> **Note:** Points on the border never change, so both floors agree there.

## Coming Up With The Solution

### Example 1: one row of numbers

Give the cells of a row the signs +, -, +. Let the floor now have `U` in columns 1 and 2, and the wanted floor have none. The gap after column 1 is 1, and after column 2 it is 1 - 1 = 0. So the first block turns once and the second never.

**Why this example?** The two standing tiles form one block, and the gap finds exactly that block.

### Brute force

Run Dijkstra over all floors. An 8 by 8 floor has about 13 million of them.

### Optimal

Each grid point gets a height: one step along a cell edge is `+1` or `-1` by colour, and three the other way across a tile. A turn changes only the middle height, by 4. So a block needs at least `|difference| / 4` turns. This is enough: where the difference is positive, a highest such point is a local top and can be turned down at once. Along a grid line the difference becomes an alternating sum of the `U` cells.

## Writing The Solution

Read the input, call `cheapestTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toy-house-floor-tile-turns-run]]

The time complexity is O(R · C) and the extra space is O(1) besides the input.

Common mistake: turning each block at most once. Nested rings need more.

**Find a number that each move changes in one place only, and the cost can be read off.**
