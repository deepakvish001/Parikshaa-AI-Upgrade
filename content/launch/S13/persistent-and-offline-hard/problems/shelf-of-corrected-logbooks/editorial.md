## Problem

**Sort all books; the first page that differs decides, and equal books keep the order of their numbers.**

```text
Input     Output
4 4       3 0 4 2 1
2 1 2 1
0 2 3
0 4 2
1 1 1
2 4 1
```

Book 3 starts with 1 and comes first. The books 0 and 4 have the same pages. Then come 2122 and 2321.

## Understand The Problem

- A copy can be made from any older book, so the books form a tree and not a chain.
- Two books can be equal although different pages were written.
- All books together have up to 1.2 · 10^9 pages.

> **Note:** We never need the pages of a book as a list. We only need its place among the others.

## Coming Up With The Solution

### Example 1: two pages

Take the books 21, 11, 12, 21. The ranks of single pages are the numbers themselves. The pairs are (2,1), (1,1), (1,2), (2,1). Sorted without repeats they are (1,1), (1,2), (2,1), so the ranks are 2, 0, 1, 2. The order is book 1, 2, 0, 3.

**Why this example?** The equal books 0 and 3 get the same rank 2, and only then the book number decides.

### Brute force

Write out each book and sort. This needs `n · q` numbers in memory, more than a billion.

### Optimal

Keep the books in a persistent segment tree: a copy makes one new block of each size and shares the rest. Then rank all blocks of the same size, from small to large. A block is the pair (rank of its left half, rank of its right half). Sort these pairs and give equal pairs the same rank. Comparing two ranks is now the same as comparing two blocks page by page. At the top each book is one block. There are about 16 sizes with at most `q` new blocks each.

## Writing The Solution

Read the input, call `shelfOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shelf-of-corrected-logbooks-run]]

The time complexity is O(n log n + q log n log q) and the extra space is O(n + q log n).

Common mistake: giving two equal blocks different ranks because they are different nodes. Then the pages behind them never count.

**To compare many versions, rank their blocks from small to large.**
