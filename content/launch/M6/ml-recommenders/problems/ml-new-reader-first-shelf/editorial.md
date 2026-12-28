## Problem

**Rank all books by an average that includes `m` imaginary ratings at the library's own average, and return the best `k`.**

```text
Input         Output
1             1 0 3
6 4 2 3       4.555555556 4.444444444 4.166666667
0 1 1 1 1 2
5 5 4 5 5 1
```

Book 1 has four ratings and keeps most of its 4.75, book 0 has one rating and is pulled from 5 down to 4.4444, so book 1 leads.

## Understand The Problem

- $\mu$ is the average over ratings, so a popular book weighs more in it.
- A silent book gets exactly $\mu$ and may stand above a disliked one.
- With `m = 0` the score is the plain average, and only then the bottom can be 0.

> **Note:** `m` says how many real ratings a book needs before its own average counts as much as the library's. The same shape appears wherever small counts lie: batting averages after one innings, or a new shop with one review.

## Coming Up With The Solution

### Example 1: a school shelf

Ratings: book 0 has 5; book 1 has 4, 4, 5; book 2 has 2. The average is 20 / 5 = 4. With m = 1: book 0 gets (5 + 4) / 2 = 4.5, book 1 gets (13 + 4) / 4 = 4.25, book 2 gets (2 + 4) / 2 = 3. With m = 6: 4.1429, 4.1111 and 3.7143.

**Why this example?** One vote loses its lead quickly: 0.25 ahead with m = 1, only 0.03 ahead with m = 6.

### Brute force

Read the whole log once for every book. With 80,000 ratings and 20,000 books that is 1.6 billion looks.

### Optimal

One pass with `np.bincount` gives all counts, and a second one with the stars as weights gives all sums. `minlength` keeps a place for silent books. Compute the scores as whole arrays, round them, and use a stable sort of the negative scores, so equal books stay in index order.

## Writing The Solution

Read the input, call `first_shelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + n_books log n_books) and the extra space is O(n_books).

Common mistake: Averaging the books' averages to get $\mu$. A book with one rating then has the same say as a book with a thousand.

**Trust a small count only a little, and say how little with `m`.**
