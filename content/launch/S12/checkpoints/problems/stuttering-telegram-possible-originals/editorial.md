## Problem

**Count the different strings left after removing one of two equal neighbouring blocks of `s`.**

```text
Input    Output
abbcbc   2
```

`abbcbc` holds the doubled blocks `b b` and `bc bc`. Removing one copy gives `abcbc` or `abbc`.

## Understand The Problem

- A stutter leaves two equal blocks side by side.
- Removing either copy gives the same string.
- Different block lengths give originals of different lengths, so they never collide.

> **Note:** Only choices with the same block length can give the same original.

## Coming Up With The Solution

### Example 1: one run that hides many choices

In `xababab`, take `L = 2`: positions 1, 2, 3, 4 have `s[j] = s[j+2]`. That is one run of 4, so three places to remove a block, but one original, `xabab`.

**Why this example?** It shows that counting places is different from counting originals.

### Brute force

Try every start and length, remove the block and store the string. This is cubic.

### Optimal

Fix `L`. Removing `L` letters at `i` or at `i'` gives the same string exactly when `s[j] = s[j+L]` for all `j` between them. So each maximal run of such positions, of length at least `L`, gives exactly one original. A run that long contains a multiple of `L`. Test anchors `0, L, 2L, ...`, extend each to the right and left by binary search with hashes, count the run if it has length at least `L`, and jump past its end. Over all `L` there are about `n log n` anchors.

## Writing The Solution

Read the input, call `countOriginals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stuttering-telegram-possible-o-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: counting every place where a block is doubled, or counting one long run once per anchor.

**Anchors placed every `L` steps find every repeated block of length `L`.**
