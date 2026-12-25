## Problem

**Find the shortest block of books to pull out so that the rest are in non-decreasing order.**

```text
Input           Output
7               3
2 4 9 8 3 5 7
```

The ordered start is 2 4 9 and the ordered end is 3 5 7. Keeping 2 and then 3 5 7 pulls out 4, 9 and 8, which is 3 books. No smaller block works.

## Understand The Problem

- `a[i]` is the number on a book, read from left to right.
- What stays is a left part plus a right part; either one may be empty.
- Equal neighbours are in order, and an ordered shelf gives 0.

> **Note:** The block is one piece. Two bad books far apart must be covered by the same block, together with everything between them.

## Coming Up With The Solution

### Example 1: two runs that need a joint

Take 3 7 8 2 6 9. The ordered start is 3 7 8 and the end is 2 6 9. Keeping 3, the right side starts at 6, so 7, 8 and 2 go: 3 books. Keeping 3 7, it starts at 9, so 8, 2 and 6 go: 3 books. Keeping 3 7 8, it starts at 9 as well, so 2 and 6 go: 2 books.

**Why this example?** The best choice keeps the whole start but drops part of the end, so both ends must be allowed to shrink.

### Brute force

Try every block and check the rest. With 100000 books there are about 5 billion blocks, far too many.

### Optimal

Find the longest ordered start and end. For each last book `a[i]` of the start, move `j` forward from the beginning of the end until `a[j] >= a[i]`. As `a[i]` only grows, `j` never goes back. The block has `j - i - 1` books. Also count the choices that keep only one side.

## Writing The Solution

Read the input, call `shortestCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shelf-cut-to-keep-orde-run]]

The time complexity is O(n) and the extra space is O(1) besides the array.

Common mistake: asking for `a[j] > a[i]`. Equal numbers are allowed to stand together.

**When one pointer's value only grows, the other pointer only moves forward.**
