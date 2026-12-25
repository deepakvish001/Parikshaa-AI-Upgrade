## Problem

**Move every ring lane by k cells, in alternating directions, and print the grid.**

```text
Input         Output
4 4 2         9 5 1 2
1 2 3 4       13 11 10 3
5 6 7 8       14 7 6 4
9 10 11 12    15 16 12 8
13 14 15 16
```

The outer ring of the 4 by 4 grid has 12 cells and moves two places clockwise. The four inner cells move two places the other way.

## Understand The Problem

- Ring `t` is the border of rows `t..r-1-t` and columns `t..c-1-t`.
- It is a lane only when it has at least 2 rows and 2 columns, so there are `min(r, c) // 2` lanes.
- `k` can be far larger than a ring, so it must be reduced.

> **Note:** A leftover single row or column stays where it is.

## Coming Up With The Solution

### Example 1: a 2 by 3 yard

Take the rows 1 2 3 and 4 5 6 with k = 2. The ring in clockwise order is 1 2 3 6 5 4. Moving two places gives 5 4 1 2 3 6, written back in the same order of cells. So the rows become 5 4 1 and 6 3 2.

**Why this example?** It has one ring and a small k, so every cell can be checked by hand.

### Brute force

Shift each ring by one cell, again and again, k modulo its length times. A ring can have 1196 cells, so over all rings this can cost about 70 million single-cell moves in the worst case.

### Optimal

Write the positions of a ring as a list in clockwise order. A clockwise move by s places sends the value at place p to place (p + s) mod length. For an odd ring use length minus s. Each cell belongs to one ring and is read once and written once, so the work is proportional to the grid. Only the values of one ring are stored at a time.

## Writing The Solution

Read the input, call `turnLanes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parking-lanes-turn-opposite-wa-run]]

The time complexity is O(r · c) and the extra space is O(r + c).

Common mistake: counting the ring length as two sides plus two sides with the corners twice. The length is 2 × (height + width) − 4.

**Turn a ring into a list, and a rotation becomes simple index arithmetic.**
