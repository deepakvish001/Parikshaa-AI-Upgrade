## Problem

**For each student, find the position of the k-th book from l whose page count lies in [x, y].**

```text
Input                       Output
7 4                         3
120 300 80 250 90 400 100   7
1 2 70 130                  6
7 2 70 130                  -1
5 3 200 500
3 2 250 300
```

The first start is 1 and the second fitting book is at position 3. That answer turns 7 into start 4 for the next student. The third start is 2 and the third thick book is at 6.

## Understand The Problem

- `e` is not the start; the start is `e XOR last`.
- Both ends of the page range are included.
- A book before position `l` is never counted.

> **Note:** Because each question opens only after the one before, they must be answered in the given order.

## Coming Up With The Solution

### Example 1: one block of four books

A shelf has 50, 200, 60, 70. We want the second book with 40 to 80 pages from position 1. The left pair holds only one fitting book, 50. So we move to the right pair and look for the first fitting book there. That is 60, at position 3. A sorted copy of each pair, (50, 200) and (60, 70), gives these counts by binary search.

**Why this example?** The sorted blocks lose the order of books, so we count in a whole block and then go down to recover the position.

### Brute force

Walk from l and count fitting books one by one. With 25000 students and 30000 books that is up to 750 million steps.

### Optimal

Every node of a segment tree stores the page counts of its books in sorted order. The number of fitting books in a node is then found by two binary searches. The books from l to n are covered by O(log n) nodes from left to right. While a node holds fewer than k fitting books, subtract its count from k and move on. In the first node that holds enough, go down: if the left child has at least k, go left; else subtract its count and go right. Each step is a binary search, so one question costs O(log² n).

## Writing The Solution

Read the input, call `kthBooks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-book-of-given-page-range-f-run]]

The time complexity is O(n log n + q log² n) and the extra space is O(n log n).

Common mistake: keeping the old key after an answer of -1. The statement makes it 0.

**Count whole sorted blocks first, then descend in the one that holds the k-th.**
