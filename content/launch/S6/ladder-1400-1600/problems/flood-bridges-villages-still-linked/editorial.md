## Problem

**For each water level, count the places that can still reach the town.**

```text
Input     Output
5 4       5 4 2 1
1 5
1 3
2 3
1 2
1 2 3 5
```

The lowest bridges are 5, 3, 3 and 2. At level 2 three of them are higher, so with the town the count is 4.

## Understand The Problem

- A bridge goes under when its height is at most the level, so equal counts as under.
- There is one path from each village to the town.
- The town is always counted, so no answer is below 1.

> **Note:** Parents have smaller numbers, so one forward loop can carry values down from the town.

## Coming Up With The Solution

### Example 1: one low bridge high up in the chain

Take a line with bridges of heights 8, 3 and 9. The lowest bridges seen by the three villages are 8, 3 and 3. At level 4 only the value 8 is above water, so the answer is 2, even though the last bridge is high.

**Why this example?** It shows that a high bridge does not help when an earlier one is under water.

### Brute force

For every level, loop over all places and check them again. With 40000 places and 40000 levels this is 1.6 billion checks.

### Optimal

A village is linked exactly when the lowest bridge on its path is above `w`. So compute `low[i] = min(low[p[i]], h[i])` once. Sort these values. For a level `w`, a binary search finds how many are at most `w`. The rest are linked, plus the town.

## Writing The Solution

Read the input, call `linkedVillages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flood-bridges-villages-still-l-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: looking only at the last bridge of each village, or counting a bridge of height exactly `w` as open.

**Turn each node into one number, then questions become counting.**
