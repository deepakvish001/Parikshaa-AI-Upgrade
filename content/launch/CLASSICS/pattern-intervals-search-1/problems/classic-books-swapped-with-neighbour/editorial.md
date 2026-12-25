## Problem

**For each asked code, find the place of that book on the nearly sorted shelf.**

```text
Input                  Output
7 3                    2
20 10 30 40 60 50 70   7
10 70 45               -1
```

The books with codes 20 and 10, and those with 60 and 50, were exchanged. So 10 is at place 2, 70 is still at place 7, and 45 is nowhere.

## Understand The Problem

- Places are counted from 1, from the left.
- Every exchange is between two neighbours, and no book is used twice.
- A code that is not on the shelf gives `-1`.

> **Note:** The shelf is not sorted, so an ordinary binary search can walk past the book.

## Coming Up With The Solution

### Example 1: one search on a shelf with two exchanges

Take the shelf `2 1 3 5 4 6 7` and look for 4. The middle is index 3 with code 5. Its neighbours are 3 and 4, and 4 is there at index 4, so the place is 5. To look for 1 instead, the three places 3, 5 and 4 do not have it. Since 1 is smaller than 5, keep indices 0 to 1, and index 1 is found at once.

**Why this example?** One search ends next to the middle and the other has to jump, so both halves of the method are seen.

### Brute force

For every question, walk along the shelf until the code appears. With 50000 books and 50000 questions this is more than a billion comparisons.

### Optimal

Think of the book that belongs at the middle. It stands at `mid-1`, `mid` or `mid+1`. Check these three places. If the code is not among them, its correct place is not the middle one. Codes are all different, so comparing with the middle book tells the side. A book two or more places left of the middle is safe to drop with the left part, and the same holds on the right. So move by two places.

## Writing The Solution

Read the input, call `findBook`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-books-swapped-with-nei-run]]

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: moving by one place and checking only the middle, which is correct only for a perfectly sorted shelf.

**When the order is off by one, widen the check by one and jump by two.**
