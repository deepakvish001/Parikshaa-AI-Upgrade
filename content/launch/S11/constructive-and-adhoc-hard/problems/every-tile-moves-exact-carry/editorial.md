## Problem

**Find a permutation where every element moves in its given direction and the total distance is exactly S.**

```text
Input       Output
1           2 6 1 5 4 3
++-+-- 12
```

For ++-+-- the answer 2 6 1 5 4 3 walks 1+4+2+1+1+3 = 12 steps.

## Understand The Problem

- `+` forces `p_i > i`, `-` forces `p_i < i`.
- The first tile can only go right and the last only left.
- `S` can be about `5·10^9`.

> **Note:** Count tiles crossing each gap instead of following single tiles.

## Coming Up With The Solution

### Example 1: four tiles

Take ++-- and S = 8. S = 2·(f_1+f_2+f_3), so the sum is 4. At most f = 1, 2, 1. So f = 1, 2, 1: tile 1 opens an arc and place 1 is taken later, tile 2 the same. Place 3 takes value 2 and ends the arc of tile 2, place 4 takes value 1 and ends the arc of tile 1. So p = 4 3 2 1, and the walk is 3+1+1+3 = 8.

**Why this example?** It is the largest walk, where every gap carries as much as it can.

### Brute force

Try all n! permutations.

### Optimal

Let f_t count tiles crossing gap t rightwards; equally many cross leftwards, so S = 2·Σf. At a `+`, f_t − f_(t−1) is 0 or 1 and f_t ≥ 1. At a `-` it is −1 or 0 and f_(t−1) ≥ 1. f ends at 0. Any such list can be turned into p with two stacks: tiles waiting for a place and places waiting for a tile. The highest list is min(number of `+` so far, number of `-` after). The lowest is 0 only between a `-` and a following `+`, else 1. Clamping a level L between them stays valid. Pick the largest L whose sum is not too big, then add 1 to the needed number of free entries, each only after the neighbours it depends on. So every even total between the two ends exists.

## Writing The Solution

Read the input, call `carryTiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-tile-moves-exact-carry-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: raising entries in any order, or forgetting that S must be even.

**When a total of distances is asked for, count crossings at every gap.**
