## Problem

**For each test, find the voltage after it passes through the boxes l to r in order.**

```text
Input        Output
4 4          230
20 200 240   220
-5 210 230   110
10 0 500     225
0 220 225
1 2 230
1 4 150
3 3 100
2 4 300
```

In the first test box 1 gives 240 and box 2 turns it into 230.

## Understand The Problem

- Each box adds `d` and then forces the result between `lo` and `hi`.
- The boxes are used in order, and each one exactly once.

> **Note:** A minimum can be taken twice without harm, but a box applied twice changes the answer.

## Coming Up With The Solution

### Example 1: two boxes joined into one

Take box (5, 0, 10) then box (3, 0, 12). Together they add 8. The limits of the first, 0 and 10, pass through the second and become 3 and 12. So the joined box is (8, 3, 12).

**Why this example?** It shows that the pair is again a box of the same kind.

### Brute force

Push the voltage through every box. With 30000 long tests this is 900 million steps.

### Optimal

A box after a box is one box. Its `d` is `d1 + d2`. Its limits are `lo1 + d2` and `hi1 + d2`, each forced between `lo2` and `hi2`. Build a table of joined boxes for all blocks of length `2^k`. For a test, split the length `r - l + 1` into powers of two, and apply those blocks from left to right. They do not overlap, and there are at most 15.

## Writing The Solution

Read the input, call `finalVoltage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:voltage-after-a-line-of-stabil-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: covering the range with two overlapping blocks, as for a range minimum.

**A sparse table can also hold functions, but then the blocks must not overlap.**
