## Problem

**Join overlapping vehicle masks and a class map into one map without overlaps, then measure how well its pieces agree with the true ones.**

```text
Input              Output
1                  4 0 1 2 3
3 6 3 3 4 2 50 3   1 1 1 2 2 4
0.9 0.8 0.7        1 1 1 2 2 4
0 1 0              3 3 3 3 4 4
111000             0.833333 0.800000 0.800000 -1.000000 0.811111
111000
000000
001110
001110
000000
000000
011100
001000
2 2 2 2 2 3
2 2 2 2 2 3
2 2 2 2 3 3
0 1 2
1 1 1 2 2 0
1 1 2 2 2 0
3 3 3 3 3 0
```

Car, bus and road match with 5/6, 4/5 and 4/5. The grass piece lies mostly on void, so its class is left out, and the mean of the three is 0.811111.

## Understand The Problem

- `keep` compares the free pixels with the whole mask, not with the map.
- The smallest area for stuff counts only pixels that no vehicle has taken.
- Void helps twice: it leaves the union, and it excuses pieces that lie mostly on it.

> **Note:** Matches need no search for the best partner. Pieces of one map do not overlap, so an IoU above one half can happen with one partner only.

## Coming Up With The Solution

### Example 1: one car, seen twice

Masks with scores 0.9 and 0.6 cover pixels 1 to 4 and 2 to 5 of a row, `keep` is 50. The first is painted. The second has only pixel 5 free, 1 of 4, so it is skipped. If the truth is one car on 1 to 5, the IoU is 4/5, with no false piece: quality 0.8.

**Why this example?** Without the overlap rule a second car of one pixel would appear, and the quality would fall to 0.8 / 1.5 = 0.53.

### Brute force

Compare every painted piece with every true one, pixel by pixel. With 60 pieces against 200 this reads the whole map thousands of times.

### Optimal

Paint in order; the zeros of the map are the free pixels. For the score, turn the two numbers of each pixel into one and count them in a single pass. The table that comes out holds shared parts in its cells, areas in its sums and void in its first column, so all unions follow by adding and subtracting.

## Writing The Solution

Read the input, call `merge_map`, give its result to `map_quality`, and print both answers.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N * H * W + M * S), where M is the number of painted pieces, and the extra space is O(H * W + M * S).

Common mistake: Forming the union with the full painted area. A piece that reaches into void is then punished for pixels nobody has labelled.

**One table of number pairs answers every question about two maps.**
