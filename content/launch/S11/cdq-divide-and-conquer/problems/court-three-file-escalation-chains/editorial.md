## Problem

**Count triples of files that go up in shelf order, in claim value (strictly) and in pages (not falling).**

```text
Input   Output
4       2
2 1
5 3
4 2
7 3
```

With file 2 in the middle there is 1 file before it and 1 after it that fit, so 1 chain. File 3 in the middle gives 1 more. Files 1 and 4 cannot be in the middle.

## Understand The Problem

- A chain is three files at any positions, not only neighbours.
- Values must rise strictly, pages may stay equal.
- The answer can be about 2·10^13, so it needs 64 bits.

> **Note:** Triples are too many to list, so they must be counted in groups.

## Coming Up With The Solution

### Example 1: five files with one tie

Take (value, pages) = (1,2), (3,2), (3,5), (4,6), (5,6). For the middle (3,2) the left has 1 file and the right has 2, giving 2. For (3,5) the left has 1 and the right 2, giving 2. For (4,6) the left has 3 and the right 1, giving 3. The total is 7.

**Why this example?** Files 2 and 3 have equal values, so they never meet in one chain.

### Brute force

Check all triples. With 50000 files there are about 2·10^13 of them.

### Optimal

Each chain has exactly one middle file. So the answer is the sum of left[j]·right[j]. left[j] counts earlier files with a smaller value and no more pages: three conditions. Split the positions into two halves. Sort both halves by value, walk the right half, and first put every left file with a smaller value into a Fenwick tree on pages. Doing this for halves of size 1, 2, 4 and so on covers each pair once. For right[j], reverse the shelf and replace each number x by 100001 − x: the same function then works.

## Writing The Solution

Read the input, call `countChains`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-three-file-escalation-ch-run]]

The time complexity is O(n log^2 n) and the extra space is O(n + max p).

Common mistake: using `<=` on values, or keeping the total in a 32-bit integer.

**For triples in a chain, fix the middle and count the two sides apart.**
