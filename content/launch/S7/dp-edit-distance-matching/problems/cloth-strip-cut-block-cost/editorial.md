## Problem

**Find the least cost to remake strip `a` into strip `b` when each run of cuts or stitches pays the seam fee once.**

```text
Input    Output
abxyzc   8
abc
5 5 1
```

`abxyzc` becomes `abc` by cutting `xyz` as one run. It costs 5 for the seam and 3 for three patches, so 8.

## Understand The Problem

- Dyeing costs `c` per patch.
- A run of cuts or stitches pays `o` once and `e` per patch.
- The order of patches stays.

> **Note:** Costs can add up to about 2 billion and more, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: one long run against two short ones

Take `o` 6 and `e` 1. Cutting two patches that are apart costs 7 + 7 = 14. Cutting three neighbours costs 9 once, so joining cuts into one run is often worth dyeing a patch between them.

**Why this example?** The fee per run makes the price of one step depend on the step before it.

### Brute force

Try every run length at every step. The number of ways grows exponentially with the length of the strips.

### Optimal

Keep three tables. `cut` is the best cost when the last move removes an old patch: extend the cut above for `e`, or open a new one from the best above for `o + e`. `stitch` does the same from the left. `best` is the smallest of the two and the diagonal dye or keep. One row of each is enough.

## Writing The Solution

Read the input, call `cheapestRemake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cloth-strip-cut-block-cost-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: paying `o` for every patch, or remembering only one move per cell.

**When the cost of a move depends on the previous move, put the previous move into the state.**
