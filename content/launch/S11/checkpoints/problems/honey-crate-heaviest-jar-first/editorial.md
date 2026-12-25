## Problem

**For each crate, report how many jars the heaviest-first habit packs and how much space stays free.**

```text
Input   Output
10      3 0
1 7     2 1
1 5     1 1
1 5     2 1
1 3
1 2
3 14
3 11
3 4
2 5
3 11
```

With jars 7, 5, 5, 3, 2 and capacity 11 the packer takes 7, finds that 5 no longer fits, takes 3 and stops with 1 unit free.

## Understand The Problem

- The shelf changes between questions, but a question itself removes nothing.
- A jar is taken only if it fits at that moment, so lighter jars can be taken after heavier ones are skipped.
- Capacities need 64-bit numbers.

> **Note:** Equal jars are alike, so only counts per weight matter.

## Coming Up With The Solution

### Example 1: one long stretch, then a jump

Jars 9, 8, 8, 2 and capacity 20. The heaviest fitting weight is 9. Taking 9 and 8 gives 17, and the next 8 does not fit. Only 3 is free now, so the search continues among weights up to 3 and takes the 2. Three jars go in and 1 is free.

**Why this example?** It shows one stretch cut in the middle of equal weights, and a second search with a much smaller space.

### Brute force

Sort the shelf and walk down it for every question. With 100000 events this is billions of steps.

### Optimal

Among weights that fit, the packer takes a contiguous stretch from the heaviest downward until the running total would pass the capacity. Fenwick trees of counts and sums find where the stretch ends in one descent, including how many jars of the border weight stay. The stretch contains a jar heavier than anything that can come later, so the free space left is under half of what it was. About 34 jumps are enough for any crate.

## Writing The Solution

Read the input, call `packCrates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-crate-heaviest-jar-first-run]]

The time complexity is O(q · log² w) and the extra space is O(w).

Common mistake: Stopping after the first stretch, or treating one weight per step, which is far too slow when all weights differ.

**If every jump halves the remaining budget, simulate the greedy directly in jumps.**
