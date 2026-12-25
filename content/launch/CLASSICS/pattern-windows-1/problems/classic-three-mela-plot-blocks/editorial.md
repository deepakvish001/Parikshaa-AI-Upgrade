## Problem

**Find the three starting plots of the richest non-overlapping blocks of length `k`.**

```text
Input               Output
9 2                 1 5 8
4 9 1 1 8 8 1 9 4
```

The block sums are 13, 10, 2, 9, 16, 9, 10 and 13. The middle block with sum 16 has a 13 on each side, so the total is 42.

## Understand The Problem

- Every block has exactly `k` plots, so a block is named by its start.
- Blocks may touch, but may not share a plot.
- The order of comparison for ties is first start, second start, third start.

> **Note:** A sum of three blocks can reach 8 · 10^10, so it needs 64 bits.

## Coming Up With The Solution

### Example 1: blocks of one plot

Take `k` = 1 and plots 2, 7, 3, 7, 4. With the middle at plot 2 the total is 2 + 7 + 7 = 16. With the middle at plot 3 it is 7 + 3 + 7 = 17. With the middle at plot 4 it is 7 + 7 + 4 = 18, so the starts are 2, 4 and 5.

**Why this example?** The largest block is not always in the middle of the answer, so each middle must be tried.

### Brute force

Try all triples of starts that do not overlap. With 80000 plots this is around 10^14 triples, which cannot finish.

### Optimal

Make the array `w` of block sums. Once the middle start `mid` is fixed, the left block and the right block do not affect each other. Keep `left[i]`, the best start up to `i`, changing only on a strictly larger sum, and `right[i]`, the best start from `i` on, changing also on an equal sum. Both keep the earliest block. Then check each `mid` once and replace the answer only on a strictly larger total.

## Writing The Solution

Read the input, call `bestBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-three-mela-plot-blocks-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using `>` when filling the right side, which keeps a later block among equals.

**Fix the middle part, and precompute the best of everything on each side.**
