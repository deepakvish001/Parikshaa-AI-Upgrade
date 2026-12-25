## Problem

**For two walks in a tree, find the length of the common start of the letters they read.**

```text
Input     Output
5 2       2
banan     0
1 2 2 4
4 1 2 5
1 4 3 5
```

`aab` and `aan` share `aa`, so 2. `baa` and `naan` differ at once, so 0.

## Understand The Problem

- A walk has one highest corner, where it turns from going up to going down.
- The answer is a length from 0 to the shorter walk.
- Letters are on corners, so the turning corner is read once.

> **Note:** A walk is not a single downward path, so one ordinary prefix hash is not enough.

## Coming Up With The Solution

### Example 1: one walk that turns

Corners 3 and 5 both hang below 2, with boards 2 = `t`, 3 = `s`, 5 = `p`. Walk 3 to 5 reads `stp`: the up half is `st`, the down half is `p`.

**Why this example?** It shows why the turning corner belongs to one half only.

### Brute force

Write both walks out and compare. A lane of 80000 corners and 10000 questions is about 800 million steps.

### Optimal

From corner 1 keep two hashes on every corner: the path read downwards, and the same path read upwards with letter i times base to its depth. The up half of a walk is a difference of upward hashes divided by a power of the base. The down half is a difference of downward hashes. Shift the first half by the length of the second and add. The first m letters need only the corner m steps along, found by heavy chains. Binary search m, comparing the two hashes.

## Writing The Solution

Read the input, call `commonReading`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bazaar-lane-walks-common-readi-run]]

The time complexity is O(n + q log² n) and the extra space is O(n).

Common mistake: reading the turning corner twice, or gluing the halves without the shift.

**A tree path is one upward string and one downward string; hash both directions.**
