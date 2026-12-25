## Problem

**Count the runs of moves whose total change is below zero.**

```text
Input       Output
4           6
3 -5 2 -1
```

The heights are 0, 3, -2, 0, -1. A sinking stretch is a pair where the later height is lower than the earlier one. There are six such pairs, so the answer is 6.

## Understand The Problem

- A stretch is a pair of heights: the one before it and the one after it.
- Equal heights do not count.
- The answer can be about 5 billion, which does not fit 32 bits.

> **Note:** The first height is 0, before any move. Do not leave it out.

## Coming Up With The Solution

### Example 1: a dive and a recovery

Take moves 2, -3, 1. The heights are 0, 2, -1, 0. Pairs with a later lower height: 0 and -1, 2 and -1, 2 and 0. So three stretches sink.

**Why this example?** It has pairs that sink and a pair with equal heights, 0 and 0, that must not be counted.

### Brute force

Start at each move and keep adding the next ones, counting every negative sum. This is about 5 billion additions for 100000 moves.

### Optimal

Turn changes into heights with a running sum. Now count pairs where the earlier height is larger. Merge sort does this: when a value from the right half is taken before the left half is empty, all remaining left values are larger, so add their number.

## Writing The Solution

Read the input, call `sinkingStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:submarine-stretches-that-end-d-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `<=` in the merge. Equal heights would then count, although their sum is zero.

**A sum over a stretch is a difference of two prefix sums, so counting stretches becomes counting pairs.**
