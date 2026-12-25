## Problem

**Count the dark and light tiles whose removal leaves a floor that mats can still cover.**

```text
Input   Output
2 2     4
..
..
```

On a 2 by 2 floor every dark tile and every light tile share a side, so each of the 4 choices leaves one mat place.

## Understand The Problem

- The floor must be coverable before anything is taken.
- One dark and one light tile are removed, anywhere.
- A pair is counted once: which dark, which light.

> **Note:** There are up to 20000 tiles of each colour, so about 4 · 10^8 pairs. They cannot be tried one by one.

## Coming Up With The Solution

### Example 1: a straight line of four tiles

Tiles 1 to 4 in a row are covered as 1-2 and 3-4. Removing tiles 1 and 4 leaves 2-3, which works. Removing 3 and 2 leaves tiles 1 and 4 apart, which fails. In all 3 of the 4 pairs work: the chain between mats goes one way only.

**Why this example?** The answer is not symmetric, and a connected floor is not enough once there are holes.

### Brute force

Remove each pair and run a matching again. That is 4 · 10^8 matchings.

### Optimal

Take one covering. Removing the dark tile of mat i and the light tile of mat j leaves the light tile of i and the dark tile of j bare. The floor can be covered again exactly when an alternating path joins them. Make a graph on mats with an edge u → v when the dark tile of u touches the light tile of v. Such a path exists exactly when j reaches i, and i = j always works. So count the reachable ordered pairs: shrink strongly connected components, and OR bitsets from successors in reverse topological order.

## Writing The Solution

Read the input, call `goodSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trapdoor-and-lamp-on-stage-run]]

The time complexity is O(f · √f + f² / 64) and the extra space is O(f² / 64).

Common mistake: assuming any dark and light tile of one piece of floor works. That holds only for special floors.

**After one matching, "can it be repaired" is a question of reachability.**
