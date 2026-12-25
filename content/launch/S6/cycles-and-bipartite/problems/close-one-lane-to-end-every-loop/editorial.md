## Problem

**Find the smallest-numbered lane whose closing removes every loop.**

```text
Input   Output
5 6     3
4 5
1 2
2 3
3 1
3 4
4 2
```

There are two loops in the first sample. Only lane 3 lies on both of them, so only closing it works.

## Understand The Problem

- Lanes are numbered by their place in the input, from 1.
- `0` means nothing has to be closed.
- `-1` means the loops cannot all be broken by one lane.

> **Note:** A lane that works must be on every loop, not only on one of them.

## Coming Up With The Solution

### Example 1: two loops sharing one lane

Lanes are 1: 1→2, 2: 2→3, 3: 3→1, 4: 2→4, 5: 4→1. The loops go through points 1, 2, 3 and points 1, 2, 4. Both use lane 1. Closing lane 1 leaves no loop, so the answer is 1.

**Why this example?** Lanes 2 and 3 break only one loop each. Only the shared lane is enough.

### Brute force

Close each of the `m` lanes and test the town again. That is 20000 tests of about 20000 lanes, 4 × 10^8 steps.

### Optimal

First find one loop with a depth-first walk that remembers the lane into each point. The wanted lane lies on every loop, so it is one of the lanes of this loop, at most `n` of them. Sort them by number. For each, ignore it and peel points with no incoming lane. If all points get removed, no loop is left. The first success is the answer.

## Writing The Solution

Read the input, call `laneToClose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:close-one-lane-to-end-every-lo-run]]

The time complexity is O(n · (n + m)) and the extra space is O(n + m).

Common mistake: trying only the lane where the walk noticed the loop. Another lane of the same loop may be the one that all loops share.

**To break all cycles with one edge, search only inside one cycle.**
