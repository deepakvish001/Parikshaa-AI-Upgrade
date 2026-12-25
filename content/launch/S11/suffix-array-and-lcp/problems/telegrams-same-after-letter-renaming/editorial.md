## Problem

**Count the different shapes of blocks, where renaming the letters does not change the shape.**

```text
Input   Output
abab    4
```

In `abab` every block of one length has the same shape, so there are 4 shapes.

## Understand The Problem

- A codebook is a one-to-one renaming, so only the pattern of equal letters matters.
- Blocks of different lengths are never alike.
- The codebook may differ from pair to pair.

> **Note:** There are only 10 letters, and this number is what the solution leans on.

## Coming Up With The Solution

### Example 1: a short tape

Take `aab`. Length 1 has one shape. Length 2 has two shapes, `aa` with equal letters and `ab` with different ones. Length 3 has one, `aab`. The answer is 4.

**Why this example?** Two blocks of the same length split here into two shapes, unlike in `abab`.

### Brute force

Rename every block by the order of first appearance and keep a set. There are about 2·10^8 blocks.

### Optimal

Code each position of a block by the distance back to the same letter inside the block, or 0 if there is none. Two blocks look alike exactly when their codes are equal. The code of a block is a beginning of the code of its suffix, so we count distinct beginnings of all suffix codes. Sort the suffixes by their codes and subtract the shared length of neighbours from `n(n+1)/2`. To compare fast, note that the code of suffix `i` equals the distance array of the whole tape, except that the first place of each letter after `i` is 0. There are at most 10 such places. Between the special places of both suffixes, the codes are raw distances, so an LCP query on the distance array jumps over them. At a special place compare the two values directly. One comparison takes at most about 20 jumps.

## Writing The Solution

Read the input, call `countShapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegrams-same-after-letter-re-run]]

The time complexity is O(n · 10 · log n) and the extra space is O(n log n).

Common mistake: building a suffix array of the distance array and using its order. The zeros change the order.

**When a suffix differs from a fixed array in few places, jump between those places.**
