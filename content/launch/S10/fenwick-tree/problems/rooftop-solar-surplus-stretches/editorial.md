## Problem

**Count the blocks of at least L days whose total is above zero.**

```text
Input         Output
5 2           6
3 -5 4 2 -3
```

A block's sum is the difference of two running totals, so we count pairs of totals that rise, far enough apart.

## Understand The Problem

- `b[i]` can be negative, so longer blocks are not always better.
- A sum of 0 does not count.
- The answer can be near 5·10^9, so use a 64-bit integer.

> **Note:** With negative numbers no two-pointer window works here.

## Coming Up With The Solution

### Example 1: four days

Numbers 2, -1, -1, 3 with L = 3 give totals 0, 2, 1, 0, 3. For end 3, only total 0 at place 0 is allowed, and 0 is not below 0, so nothing. For end 4, totals 0 and 2 are allowed, and both are below 3, so 2.

**Why this example?** It shows the strict comparison and how a new start becomes allowed only when the end moves far enough.

### Brute force

Try every block and keep a running sum. That is about 5·10^9 blocks for n = 10^5.

### Optimal

Let P be the running totals with P[0] = 0. Days i+1..j have sum P[j] − P[i], and the length is j − i. So count pairs with i ≤ j − L and P[i] < P[j]. Move j from L to n. Just before handling j, the start j − L becomes allowed, so insert P[j − L]. Then count the inserted totals smaller than P[j]. A binary indexed tree over the ranks of all totals does both in O(log n). Totals reach 10^11, so keep them in 64 bits and compare by rank.

## Writing The Solution

Read the input, call `surplusStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rooftop-solar-surplus-stretche-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: inserting P[j] before asking, or asking for totals up to P[j], which counts periods with sum 0.

**A condition on the length of a block is only a delay before a start may enter the tree.**
