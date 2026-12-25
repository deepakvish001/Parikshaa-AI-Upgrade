## Problem

**For each range of sticks find the largest even total of a group whose longest stick is shorter than the rest together.**

```text
Input           Output
6 2             24
4 40 3 6 10 4   0
1 6
2 4
```

The 40 cannot be used. The rest makes 27, and without the 3 it is 24, where 10 is below 14. Among 40, 3 and 6 nothing fits.

## Understand The Problem

- A frame needs its longest stick strictly below the sum of the others.
- The total of the frame must be even.
- The answer is `0` when no group works.

> **Note:** The total can pass 32 bits.

## Coming Up With The Solution

### Example 1: one odd stick that hurts

Take sticks 1, 8, 4, 4. The total 17 is odd, so an odd stick must go, and 1 is the only one. Then 8 is not below 4 + 4. So no frame has the 8. Drop it: 1, 4, 4 has total 9, and without the 1 the pair 4, 4 fails. In the end the answer is 0.

**Why this example?** It shows that the parity repair and the longest stick must be checked together.

### Brute force

Try all groups of the range. With 50 sticks that is already 10^15 groups.

### Optimal

Let `M` be the longest stick left. With an odd total, any even group misses at least the shortest odd stick `o`, so total minus `o` is the best we can hope for. If `M` fits, take it. If `M` does not fit, every smaller group with `M` fails too, so `M` is useless: drop it. Then `M ≥ rest - o` and `o ≤ M`, so the rest is at most `2M`, and the total falls to two thirds or less. That keeps the drops below 80. A sparse table gives the next longest stick by splitting ranges.

## Writing The Solution

Read the input, call `evenFrames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:striped-frame-longest-even-bor-run]]

The time complexity is O(n log n + q log² A), A is the largest total and the extra space is O(n log n).

Common mistake: removing the odd stick only after a frame was found. The longest stick may not fit any more.

**If the extreme element fails with the best helpers, it fails with all, so throw it away.**
