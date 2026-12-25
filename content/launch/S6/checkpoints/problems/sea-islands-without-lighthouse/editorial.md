## Problem

**Count the islands with no lighthouse and give the size of the biggest one.**

```text
Input   Output
3 4     2 2
##.L
...#
#..#
```

The chart has three islands. The top left one has 2 squares, the bottom left one has 1 square, and the right one holds an L. So 2 islands are dark and the biggest has 2 squares.

## Understand The Problem

- `#` and `L` are both land.
- Only the four side neighbours join squares.
- One `L` anywhere lights the whole island.

> **Note:** With up to 90000 squares, a stack or a queue is safer than deep recursion.

## Coming Up With The Solution

### Example 1: a tiny chart with a lamp

Take one row `##.#L.#`. The first island has 2 squares and no L, so it is dark. The second has `#L`, so it is lit. The third has 1 square and is dark. The answer is 2 and 2.

**Why this example?** A lighthouse appears as the second square of an island, so checking only the first square would fail.

### Brute force

Give each land square a number and keep copying the smaller number to neighbours until nothing changes. A winding island needs many thousands of sweeps.

### Optimal

Go over all squares. From each unvisited land square run a search: push it, pop squares, push unvisited land neighbours. Count squares and remember any L. When the search ends, a group with no L adds 1 and may raise the biggest size.

## Writing The Solution

Read the input, call `darkIslands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sea-islands-without-lighthouse-run]]

The time complexity is O(R·C) and the extra space is O(R·C).

Common mistake: stopping the search as soon as an L is found. The rest of that island then looks like a new dark island.

**Finish the whole group first, then judge it.**
