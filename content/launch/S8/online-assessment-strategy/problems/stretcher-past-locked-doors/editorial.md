## Problem

**Move from S to T with as few forced doors as possible, then as few moves as possible.**

```text
Input   Output
2 3     0 4
SDT
...
```

The straight route `S D T` costs one door. The route below costs no door and four moves, so it wins even though it is longer.

## Understand The Problem

- Doors matter first, moves second.
- Walls cannot be entered at all.
- Print `-1` if `T` is cut off.

> **Note:** A simple queue search is not enough, because a door step is much more expensive than a normal step.

## Coming Up With The Solution

### Example 1: a door that saves many moves

In `S D T` with a free row below of length 3, the door route is `(1,2)` and the free one `(0,4)`. Compare the first numbers: 0 is below 1, so `(0,4)` wins.

**Why this example?** The shorter route loses, which is the case a plain search gets wrong.

### Brute force

Store a best pair for every cell and improve all cells until nothing changes. A winding floor needs as many sweeps as its path is long, so it times out on large grids.

### Optimal

Write the pair as `doors * 1000000 + moves`. Moves are below 1000000, so comparing numbers compares pairs. Run Dijkstra: take the cheapest waiting cell, try four neighbours and add 1, plus 1000000 for a door. The first time `T` is taken, that cost is final.

## Writing The Solution

Read the input, call `stretcherRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stretcher-past-locked-doors-run]]

The time complexity is O(r·c log(r·c)) and the extra space is O(r·c).

Common mistake: searching by moves first and counting doors on that route. The two orders give different answers.

**A two-level goal becomes one number when the lower part can never overflow into the upper.**
