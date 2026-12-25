## Problem

**For each shelf range, find the lightest starter anvil that lets all its blocks be welded on.**

```text
Input     Output
4 1       2
3 1 8 2
1 4
```

Starting at 2 kg, the blocks go on from light to heavy and each one fits. Starting at 1 kg, the anvil has 7 kg when the block of 8 comes, so it fails by one.

## Understand The Problem

- A block may be used when the anvil weighs at least as much.
- Using a block only adds weight, so taking light blocks first is never worse.
- Plans are independent of one another.

> **Note:** The answer is the largest shortfall of any block against the lighter blocks of its range.

## Coming Up With The Solution

### Example 1: one stuck step

Blocks 2, 2, 9 and a plan over all of them. A 2 kg starter takes both small blocks and reaches 6 kg. The 9 is 3 kg too heavy, so raise the starter to 5. Then the anvil reaches 9 exactly, and the answer is 5.

**Why this example?** The heaviest block decides here, but with one more block of 3 it would not, so the whole range must be looked at.

### Brute force

Sort the blocks of every plan and scan them. With 20000 plans over 50000 blocks this is far too slow.

### Optimal

Keep one version of a segment tree over weights for every shelf prefix, storing counts and sums. Two versions give any range. Set the strength to the start plus the sum of blocks not heavier than the current strength, and repeat. If it stops growing, find the next block by its rank and raise the start by the missing amount. After a raise, the next stuck point is more than twice as large, so there are only few rounds.

## Writing The Solution

Read the input, call `lightestAnvils`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:starter-anvil-for-shelf-blocks-run]]

The time complexity is O((n + q · log V) · log n), V is the largest weight and the extra space is O(n log n).

Common mistake: raising the start only once, or looking only at the heaviest block.

**Jump over everything you can already afford, and pay only for the real gaps.**
