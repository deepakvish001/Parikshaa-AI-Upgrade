## Problem

**For each drive, find the last pass and the number of stops, while checkpoints change.**

```text
Input       Output
4 6 4       4 3
1 3 5       5 1
4 5 1       4 2
6 6 2
1 2 4
2 1 4 2
1 2 6 6 3
2 1 4 2
2 3 4 6
```

The first car goes 2, 5, 1, 4 with three stops. After checkpoint 2 changes, pass 5 is left alone up to the end.

## Understand The Problem

- A checkpoint acts on the pass that the car has now, not on the first one.
- Getting the same number back is still a stop.
- A change holds for all later drives.

> **Note:** `k` is small. That is the hint: we can afford to remember an answer for each incoming pass.

## Coming Up With The Solution

### Example 1: a block of two checkpoints

Let checkpoint A swap 1..2 to 3, and the next one, B, swap 3..3 to 1, with k = 3. Table of B alone: 1 stays 1, 2 stays 2, 3 becomes 1 with one stop. Now put A in front: passes 1 and 2 both take the entry of 3 and one more stop. So 1 and 2 end as 1 with two stops, and 3 ends as 1 with one stop.

**Why this example?** It shows that a new front checkpoint copies one entry over a whole run.

### Brute force

Walk each drive. 30000 drives over 40000 checkpoints are 1.2 billion steps.

### Optimal

Cut the road into blocks of about 130 checkpoints. For each block keep a table over the incoming passes: the outgoing pass and the stops. Build it from the block's last checkpoint to its first; each checkpoint fills the run `a..b` with the entry of `c` plus one stop. A drive walks the two loose ends and jumps over whole blocks. A change marks one table as old, and we rebuild it only when a drive needs it.

## Writing The Solution

Read the input, call `passTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:city-passes-swapped-at-checkpo-run]]

The time complexity is O(q · (n / B + B + B · k)), where the k part is a fast fill and the extra space is O(n + (n / B) · k).

Common mistake: reading the entry of `c` during the fill. If `c` is inside the run, it is already changed. Read it once before.

**Few states and many cells: let each block remember its answer for every state.**
