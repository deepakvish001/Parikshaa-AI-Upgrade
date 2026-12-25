## Problem

**List the book numbers slant by slant, and from the lower shelf upward inside a slant.**

```text
Input     Output
3         1 4 2 6 5 3 7 8
3 1 2 3
2 4 5
3 6 7 8
```

Book 4 (shelf 1, position 0) and book 2 (shelf 0, position 1) both lie on slant 1, and 4 comes first as it is lower. The other slants follow the same rule.

## Understand The Problem

- The slant of a book is its shelf number plus its position, both from 0.
- Shelves may have any length, so a slant can have gaps inside it.
- The numbers themselves may repeat and play no part in the order.

> **Note:** A square table is only a special case. Never take the width from one shelf.

## Coming Up With The Solution

### Example 1: a long middle shelf

Take shelves with 1, 3 and 1 books: 5, then 6 7 8, then 9. From the bottom: 9 goes to slant 2. Then 6, 7, 8 go to slants 1, 2, 3. Then 5 goes to slant 0. Reading the lists gives 5, 6, 9 7, 8.

**Why this example?** The longest shelf is neither the first nor the last, which breaks guesses about the number of slants.

### Brute force

For each slant, look at every shelf and take the book if it exists. With 50000 shelves and one of length 50000 this needs billions of checks. Sorting the books by slant is much better, but it still costs an extra log factor.

### Optimal

Do not search for books, send each book to its place. Keep a list for every slant. Visit the shelves from bottom to top, so inside each list the lower book is added first. Finally join the lists from slant 0. Each book is handled a fixed number of times.

## Writing The Solution

Read the input, call `diagonalOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-uneven-shelves-slant-r-run]]

The time complexity is O(t), t is the number of books and the extra space is O(t).

Common mistake: assuming the first or the last shelf tells how many slants there are.

**When items must be grouped by a small whole number, drop each into its bucket.**
