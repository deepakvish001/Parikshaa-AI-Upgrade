## Problem

**List every tile in the order an outward turning walk first reaches it.**

```text
Input     Output
3 3 2 2   2 2
          2 3
          3 3
          3 2
          3 1
          2 1
          1 1
          1 2
          1 3
```

The sides have lengths 1, 1, 2, 2 and 3. The first four go once around the middle tile, and the last one collects the top row.

## Understand The Problem

- The walk turns right, down, left, up, and then repeats.
- The side length grows by 1 after every second side.
- Tiles outside the ground are not printed, but the walk goes through those places.

> **Note:** A side never visits a tile that an earlier side has visited, so nothing needs to be marked.

## Coming Up With The Solution

### Example 1: one row only

Take 1 row of 3 tiles and start at column 2. Right 1 finds column 3. Down 1 and left 2 are outside row 1. Up 2 passes through column 1, finding it on the second of its two steps. The order is columns 2, 3, 1.

**Why this example?** Most of the walk is outside, which is where time is lost on a long thin ground.

### Brute force

Walk one step at a time and print a tile when you stand on it. On a ground of 1 by 100000 the walk needs about 10 billion steps, far too slow.

### Optimal

Each side is a straight segment. If its row (or column) is off the ground, it gives nothing. Otherwise the tiles it covers form one range, found with `max` and `min` against the edges. List the range in the direction of travel, then move to the end of the side. There are only about four sides for each unit of the longer dimension.

## Writing The Solution

Read the input, call `searchOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-widening-turns-ground-run]]

The time complexity is O(r · c + max(r, c)) and the extra space is O(r · c).

Common mistake: stopping the walk when the side reaches the longer side of the ground. A start near an edge needs sides almost twice as long.

**When a walk mostly leaves the board, handle whole segments, not single steps.**
