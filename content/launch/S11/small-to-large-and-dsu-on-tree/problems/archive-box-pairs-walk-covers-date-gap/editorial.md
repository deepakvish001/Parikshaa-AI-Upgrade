## Problem

**For every subtree, count the pairs whose walk is at least the difference of their year marks.**

```text
Input       Output
5           5 2 0 0 0
1 1 2 2
3 2 9 3 4
```

Rack 3 has a year far from the others, so none of its pairs count. Five other pairs have a walk at least as long as the gap.

## Understand The Problem

- The walk between `a` and `b` turning at rack `v` of depth `D` is `d_a + d_b - 2D`.
- A difference equal to the walk is fine.
- A bay contains every pair that turns at any of its racks.

> **Note:** It is enough to count pairs at the rack where their path turns, then add the counts of the children upwards.

## Coming Up With The Solution

### Example 1: one turning rack

Let a kept box `a` be 1 link below `v` with year 10, and a new box `b` 2 links below `v` with year 4. The walk is 3 and the gap is 6, so the pair is bad. With `D = 0`: `year - depth` of `a` is 9, and `year + depth - 2D` of `b` is 6. Since 9 > 6, it is counted as bad.

**Why this example?** It shows how the absolute value splits into a test with one number from each box.

### Brute force

Try every pair and climb to the meeting rack. With 50000 racks there are over 10^9 pairs.

### Optimal

A pair is bad if `year[a] - year[b]` or `year[b] - year[a]` exceeds the walk. Only one can hold, so subtract both counts from the number of kept boxes. The first becomes `year[a] - d_a > year[b] + d_b - 2D`, the second `year[a] + d_a < year[b] - d_b + 2D`. Keep one Fenwick tree on each left side. Reuse the heavy child's trees, check each light branch before adding it, and clear a chain when it is done.

## Writing The Solution

Read the input, call `farEnoughPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:archive-box-pairs-walk-covers-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: adding a light branch before asking about all of it, so pairs inside it are counted at the wrong rack.

**Split the absolute value into two one-sided bad cases that never happen together.**
