## Problem

**For every gap, measure how far apart the two blocks of `w` codes are, and report the smallest value and how often it occurs.**

```text
Input               Output
9 3                 0 1
1 2 3 2 1 3 3 1 5
```

The first gap has blocks 1 2 3 and 2 1 3, which hold the same codes, so its difference is 0. No other gap reaches 0.

## Understand The Problem

- A block is a bag: only how many times each code is there matters.
- The difference is the number of extra copies in the later block, over all codes.
- There are `n - 2w + 1` gaps to look at.

> **Note:** Both blocks have the same size, so the extra copies on one side always equal the missing copies.

## Coming Up With The Solution

### Example 1: a repeated pair

Take `w = 2` and codes 5 5 5 6 6. Gap one compares 5 5 with 5 6: one rewrite. Gap two compares 5 5 with 6 6: two rewrites. So the smallest difference is 1, seen once.

**Why this example?** The same code appears several times, so only counting copies gives the right answer.

### Brute force

Count both blocks again for every gap. With `n = 100000` and a large `w` this is billions of steps.

### Optimal

Keep for every code `d` = later count minus earlier count, and `extra`, the sum of the positive `d`. When the gap moves one step, the oldest entry leaves the earlier block (`+1`), one entry goes from later to earlier (`-2`), and a new one joins the later block (`+1`). Every change of a single `d` adjusts `extra` by the change of its positive part. Compare `extra` with the best after all three changes.

## Writing The Solution

Read the input, call `calmest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pharmacy-sales-before-and-afte-run]]

The time complexity is O(n) and the extra space is O(largest code).

Common mistake: comparing only which codes are present, or reading `extra` in the middle of a step.

**When a window slides, update the answer's parts instead of counting them again.**
