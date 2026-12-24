## Problem

**For every bead, find the longest mirror pattern that keeps it.**

```text
Input   Output
dbaad   4 3 4 4 4
```

The row is dbaad. The pattern daad uses beads 1, 3, 4 and 5. Bead 2 is b, which has no partner, so it can only be the middle, as in dbd with 3 beads.

## Understand The Problem

- Removing is allowed, moving is not.
- The answer is per bead, so there are n numbers.
- A lone bead already counts as a pattern of size 1.

> **Note:** One run of the usual mirror table gives only the best for the whole row, not per bead.

## Coming Up With The Solution

### Example 1: a middle bead

Take `ggkgg`. The k has no partner, so it must be the middle. Outside it, the left part is gg and the reversed right part is gg. Their longest shared list has 2 letters, giving 2 pairs. So the answer for k is 5.

**Why this example?** It shows that the outside of a bead is a common-list problem.

### Brute force

Try every subset of beads. With 1200 beads this is impossible.

### Optimal

A kept bead is either the middle or one end of a pair. For a pair at `i` and `j`, the parts are independent: the best mirror strictly inside, and the pairs formed outside. The inside is the usual interval table. The outside pairs a letter before `i` with a letter after `j`, going outwards, which is the longest common list of the left part and the reversed right part. Fill it for all `i` and `j` once. Then try every matching pair and every middle.

## Writing The Solution

Read the input, call `throughEach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:border-beads-mirror-through-ea-run]]

The time complexity is O(n²) and the extra space is O(n²).

Common mistake: recomputing the outside for every bead, which is cubic.

**Inside table plus outside table answers every forced position.**
