## Problem

**Find the open cell whose nearest hand wash is farthest away.**

```text
Input     Output
1 7       1 4 3
H.....H
```

The stations sit at both ends of the row. The middle column is 3 steps from each, more than any other floor cell.

## Understand The Problem

- Only `.` cells can be the answer; stations and walls cannot.
- The distance of a cell is to its closest station.
- A cell with no path to a station wins over all distances.

> **Note:** The grid has at most 200000 cells, but one side alone can be very long.

## Coming Up With The Solution

### Example 1: two stations and a dead end

Take one row `.H..H`. Start with both stations at 0. Column 1 gets 1 from the first station. Column 3 gets 1 from the first, and column 4 gets 1 from the second. All three floor cells are 1 step away, so the answer is column 1.

**Why this example?** Everything ties, so only the tie rule decides.

### Brute force

From each floor cell walk outwards until a station shows up. With one station on a floor of 200000 cells, that is billions of steps.

### Optimal

Turn the search around. Put all stations in one queue at distance 0 and spread one step at a time. The first time a cell is reached is from its nearest station. Every cell enters the queue once. Then read the floor row by row and keep the first cell with the largest value, counting an unreached cell as larger than anything.

## Writing The Solution

Read the input, call `farthestSpot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hospital-floor-farthest-from-h-run]]

The time complexity is O(r·c) and the extra space is O(r·c).

Common mistake: forgetting the sealed rooms, whose cells are never reached.

**Many starting points, one BFS.**
