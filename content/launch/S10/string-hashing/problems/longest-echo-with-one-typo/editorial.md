## Problem

**Find the longest block of two equal halves where one letter may differ.**

```text
Input      Output
8          3 1
mnomnpqr
```

In `mnomnpqr` the block `mnomnp` has halves `mno` and `mnp`, with one difference, so the half is 3.

## Understand The Problem

- The two halves stand right next to each other.
- One typo is allowed, none is also fine.
- If half `L` works, a smaller half need not work.

> **Note:** Because there can be gaps, binary search on `L` is wrong. Every `L` must be tried, but cheaply.

## Coming Up With The Solution

### Example 1: a typo exactly at the anchor

Take `abcdxbcd` and `L = 4`. The anchor `x` is position 1, matched with position 5. Forwards nothing matches, but with one typo the next 4 letters do, so the echo starts at the anchor.

**Why this example?** With the typo at the anchor itself, the zero mismatch extension is empty.

### Brute force

Try every half and every start. Even with a sliding window this is about n squared, and n is 50000.

### Optimal

Fix `L` and mark positions 0, L, 2L and so on. An echo of half `L` has exactly one mark `x` in its first half, matched with `x + L`. Say the echo starts `d` letters before `x`. The `d` letters before and the `L - d` letters after must hold at most one difference together. So find the backward match and the forward match, each with zero and with one mismatch, by hashing and binary search. Then `d` exists if the backward zero and forward one, or the backward one and forward zero, add up to `L`. All `L` together have only about `n log n` anchors.

## Writing The Solution

Read the input, call `longestEcho`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-echo-with-one-typo-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: binary searching the half as if the answers had no gaps.

**To find long repeats of length L, look only at every L-th position.**
