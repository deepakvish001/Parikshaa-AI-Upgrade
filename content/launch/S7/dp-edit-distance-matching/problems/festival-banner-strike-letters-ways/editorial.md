## Problem

**Count the sets of kept places of `s` that read exactly `t`.**

```text
Input   Output
diiya   2
diya
```

`diiya` has two `i` letters and `diya` needs one. Either can stay, so there are 2 ways.

## Understand The Problem

- A way is a set of places, not the word that is left.
- The kept letters stay in their old order.
- The count can be huge, so it is taken modulo `1000000007`.

> **Note:** If `t` is longer than `s`, the answer is 0.

## Coming Up With The Solution

### Example 1: two letters that can each be chosen

Take `ggoo` and `go`. Either of the two `g` letters can stay, and after it either of the two `o` letters. That is 2 times 2, so 4 ways.

**Why this example?** The word left is the same every time, yet the answer is 4, because places differ.

### Brute force

For every letter of the banner try both choices, keep or paint. That is 2 to the power 2000 paths.

### Optimal

Keep `ways[j]`, the number of ways to get the first `j` letters of `t` from the letters read so far. A new letter `c` can be painted over, which keeps the counts, or be used as letter `j` of `t`, which adds `ways[j-1]`. Walk `j` downwards so a letter is used once.

## Writing The Solution

Read the input, call `countWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-banner-strike-letters-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: walking `j` upwards, which lets one letter count twice.

**Skip or use: two choices become one addition per cell.**
