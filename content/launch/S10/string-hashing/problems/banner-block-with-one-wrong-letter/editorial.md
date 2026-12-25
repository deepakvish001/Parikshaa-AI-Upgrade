## Problem

**For each part of the strip, find the smallest block length that gives the part after at most one letter change.**

```text
Input      Output
8 2        3
abcabdab   8
1 6
1 8
```

In `abcabd`, block length 3 needs one change. In the whole strip no shorter divisor of 8 manages with one.

## Understand The Problem

- `d` must divide the length of the part.
- At most one letter of the whole part may change, not one per block.
- `d` equal to the length always works.

> **Note:** Orders are separate; a change for one order is not kept.

## Coming Up With The Solution

### Example 1: a typo in the first block

Take `xbabab` and `d = 2`. Compare `xbab` with its shift `abab`. They differ only at the first place. So the typo is at place 0 or place 2. Place 0 has one neighbour, `a`, two places later. Changing `x` to `a` gives `ababab`.

**Why this example?** The first block is the wrong one, so it cannot be taken as the model.

### Brute force

For each divisor, check every column of the blocks. That reads the whole part, about 160 times for some lengths, for 2000 orders.

### Optimal

A part has period `d` when `t` without its last `d` letters equals `t` without its first `d` letters. One typo at place `p` can spoil only places `p - d` and `p` of this comparison. Find the first mismatch `i` with prefix hashes and binary search. Then `p` is `i` or `i + d`. For each choice, the three stretches around `p - d` and `p` must match by hash. Also the letters at `p - d` and `p + d`, when both exist, must be equal, so one new letter fits both. Try divisors from small to large.

## Writing The Solution

Read the input, call `smallestBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:banner-block-with-one-wrong-le-run]]

The time complexity is O(q · divisors · log n) and the extra space is O(n).

Common mistake: counting mismatches of the shifted comparison and accepting any 2. They must be exactly the pair that one letter explains.

**A single typo leaves a very small footprint in a shifted comparison; guess its place, then verify.**
