## Problem

**Find the smallest first move that wins on a path with wet tiles, or 0.**

```text
Input      Output
7 3        3
.#...#..
```

Tiles 1, 2 and 3 reach the gate or are wet, so tile 4 is the next losing tile, and 7 minus 4 is 3.

## Understand The Problem

- `path[i]` tells whether the marker may stop on tile `i`.
- A move may jump over water, only the landing tile matters.
- Tile 0 is dry and losing, because no move is possible there.

> **Note:** A wet tile is neither winning nor losing: nobody ever stands on it.

## Coming Up With The Solution

### Example 1: a short path with one wet tile

Take k = 2 and the path `..#...`. Tile 0 is losing. Tile 1 reaches it, so it wins. Tile 2 is wet. Tile 3 is 3 past the gate, more than 2, so it is losing. Tiles 4 and 5 reach tile 3. From 5 the player moves 2 tiles.

**Why this example?** The wet tile pushes the second losing tile away from where the usual rule n mod (k + 1) puts it.

### Brute force

For each dry tile try every move from 1 to k and check the landing tile. That is n times k, about 2.5 times 10^11 at the largest size.

### Optimal

A tile wins if it can move to a losing tile. Going forward from the gate, the nearest losing tile is the latest one found. So a dry tile is losing exactly when it is more than k past that latest one. One variable is enough. At the end, the only possible winning move goes from n to the latest losing tile, if it is within k. There is never a second one, because two losing tiles are always more than k apart.

## Writing The Solution

Read the input, call `shortestWin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:waterlogged-garden-path-walk-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using n mod (k + 1), which is right only when the whole path is dry.

**In a game on a line, often only the last losing position matters.**
