## Problem

**Turn each row of pieces into a row of books and give the helper two marks, averaged over the questions that can be marked.**

```text
Input        Output
1            0.250000 0.416667
3 5 6 2
2 2 4 1 4
3 0 3 5 -1
1 1 1 1 1
2 1 4
1 5
0
```

For question 1 the second piece is book 2 again, so book 4 moves up to place 2 and counts within the first 2 books.

## Understand The Problem

- The first mark asks how much of what is right was shown; the second asks how soon.
- `-1` is no book and takes no place.
- A question without a right book has no mark at all, not a mark of 0.

> **Note:** Both marks look only at books. The words inside the pieces, and how sure the helper was, play no part.

## Coming Up With The Solution

### Example 1: one row of six pieces

The row is 7, 7, 3, 7, 9, 3 with right books 9 and 5, and `k` is 3. The books are 7, 3, 9. Book 9 is within the first 3 and book 5 is missing, so `found` is 1/2. Book 9 stands at place 3, so `early` is 1/3.

**Why this example?** Among the raw pieces, book 9 is fifth. Without dropping the repeats both marks would come out too low.

### Brute force

Build the list of different books for each question with a loop and look through it. It is right, only slow in Python for many questions.

### Optimal

Compare every piece with the pieces before it in its row; a piece with no equal one before it is new. A running count of new pieces is the place of each book. A hit is a new piece whose book is right. Count hits with a place up to `k`, and take the largest `1 / place` over the hits. Average only over questions with a right book.

## Writing The Solution

Read the input, call `shelf_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · m²) and the extra space is O(q · m²).

Common mistake: Counting a right book once but leaving the places of its repeats, so every later book looks worse than it is.

**Decide first what counts as one result, then count.**
