## Problem

**Pull off as few books as possible so that thickness never goes down from left to right.**

```text
Input       Output
5           2
9 4 6 5 6
```

No four books of 9, 4, 6, 5, 6 are in order, but 4, 6, 6 are. So 3 books stay and 2 go.

## Understand The Problem

- Books keep their places; you only remove some.
- Equal thickness next to each other is allowed.
- The answer is a count of removed books.

> **Note:** A shelf with one book is always in order.

## Coming Up With The Solution

### Example 1: a thick book at the front

Take thicknesses 8, 1, 3, 2, 4. The chain ending at each book has 1, 1, 2, 2, 3 books. The largest is 3, so 5 - 3 = 2 books go.

**Why this example?** Keeping the first book would ruin almost everything. It shows that "keep if it fits" is not enough.

### Brute force

Try every set of books to keep and check its order. With 2000 books the number of sets is far too large.

### Optimal

Removing few is the same as keeping many. The kept books form a chain that never goes down. For each book, add 1 to the best chain among earlier books that are not thicker. The answer is `n` minus the best chain.

## Writing The Solution

Read the input, call `booksToPull`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-spines-to-pull-from-she-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: using a strict comparison, which throws away equal books that could stay.

**When asked for the fewest removals, look for the most you can keep.**
