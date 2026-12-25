## Problem

**Choose chambers with the most coal so that no chosen chamber lies in the dust of a chosen chamber above it.**

```text
Input         Output
6             20
1 1 2 2 3
3 4 5 6 3 7
2 0 1 0 0 0
```

Chamber 2 makes no dust, so 2, 4 and 5 go together for 13. In the other branch chamber 6 gives 7, more than chamber 3. The total is 20.

## Understand The Problem

- `dust[v]` counts steps down from `v`; other branches are never harmed.
- A chamber inside the dust of a chosen one is lost, even if you wanted to blast it first.

> **Note:** From above, the past looks complicated. From below, only the depth of the highest chosen chamber matters.

## Coming Up With The Solution

### Example 1: a line of four

A line of 4 chambers with coal 6, 5, 4, 3 and dust 1, 0, 2, 0. Chamber 4 gives 3. Chamber 3 gives max(4, 3) = 4. Chamber 2 has no dust: 5 + 4 = 9. Chamber 1 bars chamber 2 only, so it gives 6 + 4 = 10, more than 9.

**Why this example?** The top blast skips one level and then uses the total stored for the level below it.

### Brute force

Go down and carry how many more steps the dust falls. That is n values for each chamber, 2.5 billion states for n = 50000.

### Optimal

Let `best[v][d]` be the best total under `v` when every chosen chamber is at least `d` steps below it. Branches add up. Choosing `v` uses the cell `dust[v] + 1`. The list is as long as the deepest branch, so it can take over that child's list. Each shorter list is added once and then never read again. All these lists together have at most `n` cells.

## Writing The Solution

Read the input, call `bestBlasts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dust-fall-mine-blasts-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: copying the list of the deepest child. In one long line this costs about n²/2 steps.

**Index the state by depth and let the deepest child hand over its list.**
