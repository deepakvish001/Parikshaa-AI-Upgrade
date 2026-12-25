## Problem

**Decide whether Chhotu can reach the last stone with jumps that change by at most one step.**

```text
Input            Output
7                YES
0 1 3 4 6 9 13
```

He goes 0, 1, 3, 6, 9, 13 with jumps 1, 2, 3, 3, 4, and each differs from the one before by at most one.

## Understand The Problem

- The positions are the stones, and there is nothing to stand on between them.
- The first jump is exactly 1 step.
- What Chhotu may do next depends on the stone and on his last jump.

> **Note:** The same stone can be worth more with one last jump than with another. So the stone alone is not enough as a state.

## Coming Up With The Solution

### Example 1: a stone reached in two ways

Take stones 0, 1, 3, 4, 6. From 4 a jump of 1 leads nowhere far, but stone 6 is reached from 4 with 2 and from 3 with 3. Both lengths are kept, because later only one of them may work.

**Why this example?** Keeping a single length per stone would forget a way that is needed later.

### Brute force

Try all three lengths from each stone again and again. On stones standing close together the number of routes doubles many times over, so 2000 stones are hopeless.

### Optimal

For stone `i`, look at every earlier stone `j` and set `d` to the gap between them. If stone `j` can be reached with `d - 1`, `d` or `d + 1`, then `d` can land on `i`. Stone 0 starts with the length 0, so only 1 is possible from it. The answer is yes if the last stone has any length. There are at most `n²` pairs, about 4 million.

## Writing The Solution

Read the input, call `canCross`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-river-stones-changing-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: taking the longest jump every time, or keeping only one length for a stone.

**When the next move depends on how you arrived, put that into the state.**
