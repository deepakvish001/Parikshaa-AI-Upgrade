## Problem

**Count the different patterns with at least two colours in a strand given as blocks.**

```text
Input         Output
6             21
abcabc
1 1 2 1 1 2
```

The strand `abccabcc` has 26 places with a mixed pattern, and five patterns occur twice. So 26 - 5 = 21.

## Understand The Problem

- A pattern may begin or end inside a block.
- Different patterns count once, wherever they occur.
- The strand can have a billion beads, so it can never be written out.

> **Note:** The count can be about 2.5 * 10^17, so use 64 bits.

## Coming Up With The Solution

### Example 1: two rests behind one colour

Take `a 2, b 1, a 1, b 3`. The rests behind `a` are `babbb` and `bbb`, which share `b`. They have 5 + 3 - 1 = 7 different prefixes for `p = 1`. For `p = 2` only the first block is large enough: 5 prefixes. Behind `b` stands `abbb` with 4 prefixes. The answer is 7 + 5 + 4 = 16.

**Why this example?** Two rests share a part of a block, and one of them leaves when `p` grows.

### Brute force

Write out all beads and collect the substrings. With 10^9 beads this is hopeless.

### Optimal

A mixed pattern is a first run of `p` beads and a prefix of a rest that begins at the next block. For a fixed colour and `p` the count is the union of prefixes of some rests: their lengths minus the common beads of neighbours in sorted order. This order does not depend on `p`. So build a suffix array over the blocks, measure common prefixes in beads, and keep a linked list for each colour. Delete the blocks from small to large. A deletion joins two neighbours, and their common prefix is the smaller of the two old ones.

## Writing The Solution

Read the input, call `twoColour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:strand-written-in-blocks-run]]

The time complexity is O(m log^2 m) and the extra space is O(m).

Common mistake: comparing blocks only as equal or different. The blocks `b 2` and `b 5` still share 2 beads.

**In a string of blocks only the first and the last run are partial, so sort block starts and treat the first run as a number.**
