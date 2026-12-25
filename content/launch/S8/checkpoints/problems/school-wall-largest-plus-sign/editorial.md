## Problem

**Find the biggest plus with four equal arms made only of good tiles, and its centre.**

```text
Input   Output
5 5     9 3 3
##.##
#...#
.....
#...#
##.#.
```

The centre in row 3, column 3 has two good tiles above, below, left and right. No other tile can stretch that far in all four directions, so the answer is 9 3 3.

## Understand The Problem

- The arms of one plus must all be equal; the shortest direction decides.
- A single good tile is already a plus of 1 tile.
- Ties go to the smallest row, then the smallest column.

> **Note:** The arms only need to be good tiles; tiles outside the plus, such as the corners beside the centre, do not matter.

## Coming Up With The Solution

### Example 1: a cross with one short arm

Take a centre with 3 good tiles to the left, 3 to the right, 3 above and only 1 below. The plus can only have arms of 1, so it uses 5 tiles, although three sides could go further.

**Why this example?** It shows that the smallest of the four counts matters, not the largest.

### Brute force

Start at every good tile and grow the arms while all four stay good. On a 600 by 600 wall without cracks this is over a hundred million steps, too slow.

### Optimal

Count, for every tile, how many good tiles end at it coming from the left, the tile included. Do the same from the right, the top and the bottom. Each count needs one sweep, because it is the previous count plus one, or zero at a crack. The smallest of the four at a tile is one more than the longest arm, so the plus there has 4 times it minus 3 tiles. Scan rows from the top and keep the first strictly larger value.

## Writing The Solution

Read the input, call `biggestPlus`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:school-wall-largest-plus-sign-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: checking only two directions, or taking the largest of the four.

**A shape with arms in four directions is four one-direction counts and a minimum.**
