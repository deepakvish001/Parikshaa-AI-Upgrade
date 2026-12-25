## Problem

**Find the largest distance from the camp during the walk, and the end point.**

```text
Input        Output
2N3(2EN)4S   11 6 1
```

The walk is at (0, 2) after `2N`. The group `2EN` moves (2, 1), so 3 copies reach (6, 5) at distance 11. Then `4S` leads to (6, 1).

## Understand The Problem

- A number repeats only the letter or group right after it.
- The largest distance counts every moment, not only the end.
- Numbers can have many digits.

> **Note:** The walk can have 10^15 steps, so the note must be summed, never unfolded.

## Coming Up With The Solution

### Example 1: a detour that is repeated

Take `3(E5N5S)`. One copy moves (1, 0) and its highest value of `x + y` is 6, at (1, 5). Copy 3 starts at (2, 0), so it reaches (3, 5), distance 8. The answer is `8 3 0`.

**Why this example?** The farthest point is neither the end nor in the first copy.

### Brute force

Unfold the note and walk it step by step. With up to 10^15 steps this is impossible.

### Optimal

Split the distance into four values: `x + y`, `x - y`, `-x + y`, `-x - y`. Each grows by the same amount in every copy of a block, so its peak is in the first copy or the last one. A block is its move and four peaks. A stack handles the brackets: on `)` the group becomes one block for the note outside.

## Writing The Solution

Read the input, call `farthest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:folded-walk-note-farthest-poin-run]]

The time complexity is O(length of note) and the extra space is O(depth of brackets).

Common mistake: taking the largest `|x|` and the largest `|y|` from different moments and adding them.

**A repeated block moves in a straight line, so look at its first and last copy.**
