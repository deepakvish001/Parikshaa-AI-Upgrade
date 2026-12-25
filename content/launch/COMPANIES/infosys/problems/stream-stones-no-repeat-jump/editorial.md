## Problem

**Find the cheapest crossing when no two jumps in a row have the same length.**

```text
Input       Output
5           5
4 2 9 1 3
```

The far bank is position 6. The path 0, 2, 5, 6 uses jumps of 2, 3 and 1, all different from the one before, and it costs 2 + 3 = 5.

## Understand The Problem

- Position `n + 1` is the far bank and costs nothing.
- A stone with `-1` cannot be used at all.
- The answer can be larger than 32 bits.

> **Note:** The next jump depends on the last jump, so the stone alone is not enough to describe where you are.

## Coming Up With The Solution

### Example 1: a small stream with a submerged stone

Take stones 5, -1, 4. Jumping 1 reaches stone 1 for 5 seconds. From there a jump of 3 reaches the bank at 4. Jumping 3 to stone 3 costs 4 and then a jump of 1 reaches the bank. So the answer is 4.

**Why this example?** It shows that the order of jump lengths matters when a stone is missing.

### Brute force

Try every sequence of jumps. The number of sequences grows about 1.4 times with every extra stone, so 100000 stones are hopeless.

### Optimal

Let `best[p][j]` be the cheapest time to stand at `p` after a jump of length `j`. It comes from position `p - j` with a last jump that is not `j`, plus the time of stone `p`. The start has no last jump, so it allows every first jump. Each position has a fixed number of choices, so one pass solves it.

## Writing The Solution

Read the input, call `cheapestCrossing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stream-stones-no-repeat-jump-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping only the cheapest time of each stone. A slightly dearer way with another last jump can be the only one that goes on.

**When the next choice depends on the last one, put the last choice into the state.**
