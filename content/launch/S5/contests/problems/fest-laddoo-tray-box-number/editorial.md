## Problem

**For each question, find the box number of laddoo `p` and how many laddoos that box holds.**

```text
Input     Output
2         3 3
13 3 7    10 2
22 2 15
```

13 laddoos are cut into 7 and 6, then 4, 3 and 3, 3, and the 4 into 2 and 2. So the boxes hold 2, 2, 3, 3, 3 laddoos, and laddoo 7 is the last of box 3.

## Understand The Problem

- A tray with at most `k` laddoos is never cut.
- The left tray takes the extra laddoo of an odd tray.
- Numbers reach 10^18, so use 64-bit integers.

> **Note:** There may be as many as 10^18 boxes, so you can never build them. You can still count them.

## Coming Up With The Solution

### Example 1: seven laddoos with small boxes

Take 7 laddoos and boxes of at most 3. The cut gives 4 and 3. The 4 is cut again into 2 and 2, while the 3 is already a box. So there are 3 boxes, not 2 or 4. Laddoo 5 is the first of the right tray, so it is box 3.

**Why this example?** The two halves stop at different depths. Any guess that counts a power of two fails here.

### Brute force

Cut every tray recursively and list all boxes. That is `O(n)` work, hopeless for `n` near 10^18.

### Optimal

Follow only the path to laddoo `p`. At a tray, let `L` be the left size. If `p ≤ L`, go left. Otherwise add the boxes of the left tray, subtract `L` from `p` and go right. To count the boxes of a tray of `x`, find the first depth `d` where `x >> d ≤ k`. All `2^d` trays there are boxes, except that when `x >> d` equals `k`, the `x mod 2^d` trays with one extra laddoo are cut once more.

## Writing The Solution

Read the input, call `findBox`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-laddoo-tray-box-number-run]]

The time complexity is O(t log² n) and the extra space is O(1).

Common mistake: dividing with floating point, which silently changes numbers above 2^53.

**To find one leaf of a huge tree, walk its path and count whole subtrees by formula.**
