## Problem

**Find the most steps the joint dance can have when every block has at least k steps.**

```text
Input     Output
2         6
abcdxef
abcdef
```

With k = 2, the routines abcdxef and abcdef share the block abcd and later the block ef. Together they give 6 steps.

## Understand The Problem

- A block is unbroken in both routines.
- Blocks keep their order and do not overlap.
- Shared steps in runs shorter than `k` count for nothing.

> **Note:** The plain longest common list of steps can be much longer than what blocks allow.

## Coming Up With The Solution

### Example 1: short matches that do not count

Take `garba` and `gbrba` with k = 2. The letters g is a run of one only, so it cannot count. Later `rba` is unbroken in both, a block of 3. So the answer is 3.

**Why this example?** It shows a lonely shared step being dropped and a longer block being taken whole.

### Brute force

Try skipping a step or cutting a block at every point, without memory. The number of ways grows exponentially.

### Optimal

`run` is the length of the matching stretch ending at both places. When `run ≥ k` a block can end here. Either it has exactly `k` steps, giving `best[i-k][j-k] + k`, or it is the block that ended one step earlier, grown by one, which needs `run > k`. Call the larger of these `end`. Then `best[i][j]` is the largest of the cell above, the cell on the left and `end`. There is no loop over block lengths.

## Writing The Solution

Read the input, call `blockSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-dance-shared-blocks-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: allowing only blocks of exactly k, which loses the extra steps of a longer run.

**For a minimum block length, keep one state for starting a block and growing it.**
