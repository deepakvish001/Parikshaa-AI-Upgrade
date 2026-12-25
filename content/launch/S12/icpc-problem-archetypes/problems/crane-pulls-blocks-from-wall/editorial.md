## Problem

**After each lift, count the blocks that lose their stability and fall.**

```text
Input    Output
6 4      1
1 0 4    -1
1 4 8    0
1 8 12   1
2 3 7
2 8 12
3 5 11
5
6
1
2
```

Lifting block 5 leaves block 6 with contact from 5 to 7, left of its middle 8. So one block falls. The later orders show a gone block, a block that survives and one that falls.

## Understand The Problem

- A support counts only if the overlap has positive length.
- The middle must be inside the span of the contacts, not necessarily over a block.
- Compare `l + r` with twice the ends, so no fractions appear.

> **Note:** Removing blocks never helps another block. So the final wall after a lift is the same whatever the order of checks.

## Coming Up With The Solution

### Example 1: a beam on three posts

A beam from 0 to 9 rests on posts 0 to 1, 4 to 5 and 8 to 9. Its middle is 4.5. Without the middle post the span is still 0 to 9. Without the right post it is 0 to 5, still fine. Without the middle post too, the span is 0 to 1 and the beam falls.

**Why this example?** Only the two outer standing supports change the result.

### Brute force

Check all blocks against all blocks again after every lift until nothing changes. With 30000 blocks and orders that is far beyond 10^12 steps.

### Optimal

Sort the blocks by layer and left end. Blocks of one layer do not overlap, so their right ends are sorted too, and the blocks under or over a block are one range found by binary search. When a block leaves, check the standing blocks in its range above. For each such block move a left pointer and a right pointer past gone supports, then test the two ends. The pointers only move inward, and the ranges together have O(n) entries.

## Writing The Solution

Read the input, call `pullBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crane-pulls-blocks-from-wall-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: scanning all supports of a long beam at every check, which turns quadratic.

**When support can only shrink, pointers that never go back make the whole cascade cheap.**
