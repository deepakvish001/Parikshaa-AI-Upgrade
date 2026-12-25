## Problem

**Answer walks over a range of stations with a capped battery, while station values change.**

```text
Input       Output
4 4 10      -4
3 -6 5 -9   1
2 1 4 5     5
1 4 -6
2 1 4 5
2 2 3 6
```

The first walk has charge 7 before station 4, which takes 9, so it stops there.

## Understand The Problem

- The cap is applied at every station, not only at the end.
- Charge 0 is allowed, below 0 is not.
- The answer needs the exact station where the robot stops.

> **Note:** A larger starting charge is never worse, so each block has a smallest safe start.

## Coming Up With The Solution

### Example 1: joining two stations

Take `C = 10`, stations +8 and −5. From `x` the first gives `min(x + 8, 10)`, the second then `min(x + 3, 5)`. So the block has total 3 and cap 5, and every start of 0 or more survives it.

**Why this example?** The cap 5 is not the battery size. It comes from the order of the two stations.

### Brute force

Walk station by station: up to 2.5 billion steps.

### Optimal

A block is described by three numbers: it needs a start of at least `need`, and then turns `x` into `min(x + total, cap)`. For two blocks L and R: `total = sL + sR`, `cap = min(capL + sR, capR)`. It is safe only if `capL ≥ needR`, and then `need = max(needL, needR - sL)`. Store this in a segment tree. For a walk, take the blocks of `[l, r]` from left to right and apply them. In the first block with `x < need`, go down: take the left child if the robot survives it and move right, otherwise move left. The leaf is the answer.

## Writing The Solution

Read the input, call `walkStations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:battery-walk-past-stations-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: adding the values and capping only once, or joining blocks in the wrong order. These rules do not commute.

**If two steps join into a step of the same shape, a segment tree can hold it.**
