## Problem

**Count the runs of the cable log that connect all modules and allow two power rails.**

```text
Input   Output
3 4     3
1 2
1 2
2 3
1 3
```

With cables 1-2, 1-2, 2-3 and 1-3, module 3 appears only from cable 3. A run holding cable 4 and both cable 3 and a cable 1-2 has a loop of three.

## Understand The Problem

- A run must be a block of the log, so no cable inside it can be left out.
- Rule 2 fails exactly when the run has a loop of odd length.
- The number of runs can be about 8·10^8.

> **Note:** Adding cables never disconnects modules and never removes an odd loop.

## Coming Up With The Solution

### Example 1: two modules and a repeated cable

Take 2 modules and three cables, all 1-2. Each of the 6 runs connects both modules and has no odd loop. So the answer is 6.

**Why this example?** The same cable repeated is an even loop, so it is harmless.

### Brute force

Building and searching every run costs about m^3 steps, and even extending each start with a union-find is m^2.

### Optimal

For a fixed l let c be the first r where all modules are connected, and b the first r with an odd loop. The good r are c to b−1. Both c and b never decrease when l grows, because removing the oldest cable only loses connections and loops. So find them by divide and conquer: solve the middle start by scanning, then recurse on both sides with smaller ranges. A union-find cannot delete cables, but it can undo its latest unions, and that is all the recursion needs. Keep in each node the rail relative to its parent, join by size, and skip path compression.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:probe-cable-runs-two-power-rai-run]]

The time complexity is O(m log m log n) and the extra space is O(n + m).

Common mistake: trying two pointers, which needs deletion, or keeping path compression with undo.

**Two monotone ends, one union-find that can step back.**
