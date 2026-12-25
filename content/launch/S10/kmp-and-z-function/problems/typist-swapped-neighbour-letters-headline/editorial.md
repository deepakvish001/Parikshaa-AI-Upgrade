## Problem

**Count the windows of the page that equal the headline after at most one swap of neighbouring letters.**

```text
Input          Output
news           3 1
newsenwsnwes
```

`news`, `enws` and `nwes` appear at positions 1, 5 and 9. The first is exact and the other two need one swap, so the answer is 3 1.

## Understand The Problem

- A swap is between two places side by side inside the window.
- Swapping two equal letters changes nothing, so an exact window counts once.
- Positions are counted from 1.

> **Note:** The swap can be at the very end of the window, on the last two letters.

## Coming Up With The Solution

### Example 1: one bad pair in the middle

Take headline `paper` and window `papre`. From the left 3 letters match. The next two are `r e` while the headline has `e r`, a swap. Nothing is left after them, so the window counts.

**Why this example?** The first difference fixes where the only possible swap is.

### Brute force

For every window try each of the `m - 1` swaps and compare. With 2·10^5 letters this is far more than 10^10 steps.

### Optimal

Build the Z-array of `p`, a separator and `t`; it gives for each window how many letters `a` match from the left. Do the same on both strings reversed to get `b` from the right. If `a` is `m`, the window is exact. Otherwise the only swap that can work is at places `a` and `a + 1`: the two window letters must be the headline's two letters crosswise, and the rest must match, which means `b >= m - a - 2`.

## Writing The Solution

Read the input, call `findHeadline`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-swapped-neighbour-lette-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: accepting any window with two wrong neighbours, without checking that they are swapped.

**A match length from each side turns "one small mistake" into a constant-time check.**
