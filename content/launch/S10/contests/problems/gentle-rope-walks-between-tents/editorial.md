## Problem

**Count the pairs of tents whose height difference is at most their distance.**

```text
Input       Output
5           4
3 4 8 9 9
```

Tents 1 and 2 differ by 1 and are 1 apart. The last three tents have heights 8, 9 and 9, close enough to each other. Every other pair is too steep.

## Understand The Problem

- The distance between tents `i < j` is `j - i`.
- Exactly equal is allowed.
- Up to `5 * 10^9` pairs can be joined, so the count needs 64 bits.

> **Note:** A tent in the middle never blocks a rope.

## Coming Up With The Solution

### Example 1: a falling trail

Take heights 9, 8, 7. Each step falls by exactly 1. The values `h - i` are 8, 6, 4 and the values `h + i` are 10, 10, 10. All three share `h + i`, so the order among equal values must be right. All 3 pairs are joined.

**Why this example?** Equal keys are where a sorted count most often loses pairs.

### Brute force

Check all pairs. For 100000 tents that is about 5 billion checks.

### Optimal

For `i < j` the rule says `h[j] - h[i] ≤ j - i` and `h[i] - h[j] ≤ j - i`. These are `h[j] - j ≤ h[i] - i` and `h[i] + i ≤ h[j] + j`. Together they also force `i < j`, so the indices can be forgotten. Sort the tents by `h + i`, and for equal values by `h - i` from large to small. Walk in this order and ask a binary indexed tree how many earlier tents have `h - i` at least as large. Then add this tent.

## Writing The Solution

Read the input, call `countRopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gentle-rope-walks-between-tent-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: handling only one side of the absolute value, or sorting equal keys the wrong way.

**Split an absolute value into two inequalities and every pair condition becomes a two-key count.**
