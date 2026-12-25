## Problem

**Buy at most m books, at most c of one subject, with the largest total score.**

```text
Input       Output
5 4 2       22
9 8 7 5 4
2 2 2 1 2
```

Going down the scores, 9 and 8 are bought from subject 2. The score 7 is also subject 2, which is now full, so it is skipped. The score 5 is bought, the score 4 is skipped, and the total is 22 with one place left empty.

## Understand The Problem

- `values[i]` and `labels[i]` describe the same book.
- Both limits are upper limits, so buying fewer than `m` books is allowed.
- Subject numbers can be as large as `10^6`, so count them in a map and not in a plain array.

> **Note:** All scores are positive. So whenever a book is allowed, buying it can only help.

## Coming Up With The Solution

### Example 1: a full subject in the middle

Take `m = 3`, `c = 1`, scores 20, 18, 11, 6 and subjects 4, 4, 5, 6. Buy 20. Skip 18, because subject 4 is full. Buy 11, then 6. The total is 37. Taking the three highest scores and dropping the illegal one would give only 31.

**Why this example?** The skipped book sits between two bought ones, so the place it wanted must go to a later book.

### Brute force

Try every set of books and check both limits. There are 2 to the power n sets, which is hopeless for 50000 books.

### Optimal

Take books from the highest score down. Buy a book if its subject has fewer than `c` books, and stop after `m`. It is safe: suppose a best shelf leaves out the book we took first. Either it holds a smaller book of the same subject, or some smaller book can be swapped out. In both cases the total does not fall. Sorting costs `O(n log n)`.

## Writing The Solution

Read the input, call `bestTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-books-subject-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: cutting the list to the top `m` books before applying the subject limit, or keeping the total in 32 bits.

**When limits only forbid, try the most valuable item first and skip what no longer fits.**
