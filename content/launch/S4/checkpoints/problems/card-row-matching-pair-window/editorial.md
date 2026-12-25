## Problem

**Count the blocks whose number of equal pairs is from `lo` to `hi`.**

```text
Input     Output
4 1 2     3
1 2 1 1
```

In 1, 2, 1, 1 three blocks have 1 or 2 pairs. The full row has 3 pairs.

## Understand The Problem

- A pair is two different positions with the same number.
- The limits can be as large as `5 · 10^9`, so use 64-bit.
- With `lo` = 0, blocks without any pair count too.

> **Note:** The score of a block only grows when the block grows.

## Coming Up With The Solution

### Example 1: a lower limit of zero

Take `lo` = 0, `hi` = 0 and cards 5, 6, 5. Blocks without a pair are the three single cards, (5, 6) and (6, 5). The block of all three has one pair. The answer is 5.

**Why this example?** With `lo` = 0 there is nothing to subtract, which needs its own care in the code.

### Brute force

Start at every card, grow the block and update the counts. About `5 · 10^9` steps.

### Optimal

Count blocks with score at most `x` in one pass. Move the right end, and add to the score the number of equal cards already inside. While the score is above `x`, remove the left card: lower its count first, then subtract the new count. All starts from `left` to `right` work, so add `right - left + 1`. The answer is `atMost(hi) - atMost(lo - 1)`, and `atMost(-1)` is 0.

## Writing The Solution

Read the input, call `countBalancedBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:card-row-matching-pair-window-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: subtracting `atMost(lo)`, which throws away the blocks whose score is exactly `lo`.

**A range of a growing quantity is the difference of two "at most" counts.**
