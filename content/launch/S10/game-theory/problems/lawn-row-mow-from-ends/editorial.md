## Problem

**Count the stretches in which the starting gardener loses.**

```text
Input   Output
3 2 3   2
2 1 3
```

The times are 2, 1, 3 and a turn takes 2 or 3 minutes. Only the middle patch alone and the whole row are losing.

## Understand The Problem

- A turn mows from one end only.
- The time of one turn must lie in `p..q`.
- Every pair `(l, r)` is a separate game.

> **Note:** A stretch with no allowed turn is losing, and so is the empty stretch.

## Coming Up With The Solution

### Example 1: two equal patches

Take patches of 2 and 2 with p = q = 2. One patch alone is winning. The pair leaves one winning patch after any turn, so it is losing. The count is 1.

**Why this example?** It shows that having a turn does not mean you win.

### Brute force

Solve stretches from short to long and try every cut from both ends. That is about n³ steps, billions for n = 1500.

### Optimal

Call a stretch lost when no turn reaches a lost stretch. Times are positive, so prefix sums grow. The right-end turns from `l..r` reach right ends in one index range, and the left-end turns reach left ends in one range. Keep a prefix count of lost stretches for the current left end, and a running count for every right end. Take left ends from right to left and right ends from left to right. The range borders move only forward or only backward, so each stretch costs constant time.

## Writing The Solution

Read the input, call `lostStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lawn-row-mow-from-ends-run]]

The time complexity is O(n²) and the extra space is O(n²).

Common mistake: trying only the longest or the shortest cut. The best cut can be in the middle of the range.

**When the reachable states form a range, a prefix count answers the win test at once.**
