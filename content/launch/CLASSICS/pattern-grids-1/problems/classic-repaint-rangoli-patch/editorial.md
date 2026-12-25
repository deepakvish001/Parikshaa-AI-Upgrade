## Problem

**Repaint only the joined same-coloured patch around the start tile.**

```text
Input     Output
3 4       5 5 2 2
1 1 2 2   2 5 5 2
2 1 1 2   2 2 2 1
2 2 2 1
0 0 5
```

The start tile has colour 1. From it, three more tiles of colour 1 can be reached by side steps, so these four become 5. The other 1 is joined only by a corner, so it stays 1.

## Understand The Problem

- Only steps up, down, left and right join two tiles.
- The patch is decided by the old colour of the start tile.
- The same colour can appear in another place and must not change.

> **Note:** When the new colour equals the old one, nothing has to change, and this case must be handled on its own.

## Coming Up With The Solution

### Example 1: a U turn and a far tile

Take the rows `4 4 4` and `7 7 4` and `4 7 4`, start at the top left, new colour 2. The patch goes right along the top and then down the right side: 5 tiles. The `4` in the bottom left has only `7` beside it, so it keeps its colour.

**Why this example?** The patch turns a corner, and one tile of the same colour is cut off from it. Both mistakes show up here.

### Brute force

Mark the start tile. Scan the whole floor again and again and mark every old-colour tile next to a marked one. A long winding patch needs one scan for almost every tile, which is about 8 billion checks on a 300 by 300 floor.

### Optimal

A tile has to be looked at only once. Save `old`, stop if it equals `colour`, then paint the start tile and put it on a stack. Take a tile out, check its four neighbours, and paint and add each one that still has `old`. A painted tile no longer has `old`, so no extra visited grid is needed. Every tile is added at most once, so the work grows with `R · C`.

## Writing The Solution

Read the input, call `repaint`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-repaint-rangoli-patch-run]]

The time complexity is O(R · C) and the extra space is O(R · C).

Common mistake: forgetting the case where the new colour equals the old one. Painted tiles then still look unpainted, and the program never ends.

**Paint a cell when you add it, not when you take it out.**
