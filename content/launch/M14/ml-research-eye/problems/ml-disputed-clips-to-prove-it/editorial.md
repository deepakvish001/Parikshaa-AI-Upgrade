## Problem

**Find the first number of clips for which the exact paired test proves the new model better often enough.**

```text
Input                 Output
3                     6 1.00000000
1 0 0.05 0.9 10       12 0.61279297
0.5 0 0.05 0.55 40    12 0.55834575
0.8 0.2 0.05 0.5 40
```

With only wins, the test needs 6 of 6, because 5 of 5 still happens to a fair coin with chance 0.0625 on the two sides.

## Understand The Problem

- Clips where both models are right or both wrong do not enter the test.
- The pvalue doubles one side, so 0.05 leaves 0.025 for the new model's side.
- `-1` comes with the power at `cap`, which tells how far away you are.

> **Note:** Two models with a gap of 10 points can need 80 clips or 400: what counts is the gap against the share of disputed clips.

## Coming Up With The Solution

### Example 1: a few disputed clips at alpha 0.1

Four wins of four have pvalue 2/16 = 0.125, five of five 2/32 = 0.0625. So at alpha 0.1 the smallest proof is 5 of 5; with 6 disputed clips 6 of 6 is needed, as 5 of 6 has 2 * 7/64 = 0.22.

**Why this example?** One more disputed clip can raise the needed wins, so the power can fall.

### Brute force

Follow the chance of every pair (b, c) clip by clip. For 8,000 clips there are 32 million pairs at the end alone.

### Optimal

For each `d` keep the smallest winning count and the chance to reach it. Going from `d - 1` to `d` adds one binomial term, and the count either stays or grows by one. Then start with no disputed clip and add clips: `new[d] = old[d] (1 - r) + old[d - 1] r` with `r = p + q`. The dot product with the winning chances is the power; stop at the first `n` that reaches `want`.

## Writing The Solution

Read the input, call `clips_needed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(cap^2) simple array steps and the extra space is O(cap).

Common mistake: Halving the range of `n`. The needed wins are whole numbers, so the power has small steps down, and halving can land behind the first good `n`.

**In a paired comparison the disputed rows are the real sample size.**
