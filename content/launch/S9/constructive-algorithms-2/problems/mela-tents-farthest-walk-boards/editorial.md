## Problem

**Build a tree in which every tent's farthest distance equals its board.**

```text
Input         Output
6             YES
3 2 4 3 4 3   5 6
              6 2
              2 4
              4 3
              2 1
```

The largest number is 4, so the middle number is 2. There is one 2, three 3s and two 4s. The path uses 4, 3, 2, 3, 4, and one spare 3 hangs on the 2.

## Understand The Problem

- The farthest distance is measured to the farthest tent from that one.
- The largest board `D` is the length of the longest path.
- Any valid tree is accepted.

> **Note:** A board of `n` or more is never possible.

## Coming Up With The Solution

### Example 1: a path of length 3 with one extra tent

Numbers 3, 2, 2, 3, 3. Here `D = 3`, middle number 2, and we need two 2s. The path uses 3, 2, 2, 3. The spare 3 hangs on a tent with number 2, so it is 1 + 2 = 3 from the far end.

**Why this example?** It shows the case of two middle tents, which happens when `D` is odd.

### Brute force

Try all labelled trees and measure every tent. There are `n^(n−2)` of them, so only about 8 tents are possible.

### Optimal

In a tree the farthest tent from anywhere is always an end of a longest path. So position `i` on that path of length `D` has number `max(i, D − i)`. A tent off the path is farther from both ends than the path tent where it branches, so no number is below `ceil(D/2)`, the middle number is used only by the one or two centres, and every larger number appears at least twice (two path positions). These conditions are enough: build the path, then hang each spare tent with number `v` on the path tent with number `v − 1`. Its number becomes `v`, and the longest path stays `D`.

## Writing The Solution

Read the input, call `campPaths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-tents-farthest-walk-board-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: allowing a third middle tent, or hanging all spare tents on the centre.

**Lay the diameter first; every other board tells you where to hang.**
