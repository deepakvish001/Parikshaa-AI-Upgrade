## Problem

**For every pipe, count the pairs within `k` metres whose route uses it.**

```text
Input   Output
4 5     2 2 1
1 2 2
2 3 3
2 4 4
```

Four pairs are within 5 metres. The pair 1-3 uses two pipes, so both of them count it. Pipes 1 to 2 and 2 to 3 get 2, and pipe 2 to 4 gets 1.

## Understand The Problem

- Pairs are unordered, and each dose follows the one route between its ends.
- A distance equal to `k` still counts.
- The output keeps the order of the pipes in the input.

> **Note:** The count of a pipe can be far larger than `n`, up to hundreds of millions.

## Coming Up With The Solution

### Example 1: a centre with arms of 1, 2 and 3 metres

Junction 1 has neighbours 2, 3, 4 at 1, 2 and 3 metres, with `k = 4`. The pairs within 4 are all three pipes, 2-3 (3 m) and 2-4 (4 m); 3-4 is 5 m. So the pipe to 2 gets 3 pairs, the pipe to 3 gets 2, and the pipe to 4 gets 2.

**Why this example?** The same pair adds to two pipes, one on each arm.

### Brute force

From each junction walk the tree and push counts up the walk. That is 1.6 billion steps for 40000 junctions.

### Optimal

Every route has one highest centroid on it, and is two arms there. For a junction at distance `d` from the centroid, its partners are the junctions of other branches, or the centroid, within `k - d`. Keep the distances of the whole part sorted, and those of each branch sorted: partners are the first count minus the second. Every partner route runs from the junction up to the centroid, so add the partner numbers from the leaves of the branch upwards, and give each pipe the total below it. The other half of a pair is added by the other junction.

## Writing The Solution

Read the input, call `pipe_loads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:short-deliveries-crossing-each-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: taking away only the junction itself instead of its whole branch, which counts routes that never reach the centroid.

**Count partners per end, then let subtree sums put them on the edges.**
