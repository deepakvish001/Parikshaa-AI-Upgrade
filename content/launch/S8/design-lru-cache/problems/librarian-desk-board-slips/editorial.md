## Problem

**Write a board of slips that drops the longest unused slip when it is full.**

```text
Input    Output
2 6      10
W 1 10   -1
W 2 20   30
L 1
W 3 30
L 2
L 3
```

Books 1 and 2 are written, then book 1 is read. Writing book 3 needs room, and book 2 is now the longest unused, so it goes. That is why `L 2` gives -1.

## Understand The Problem

- `W book shelf` adds or changes a slip and counts as a use.
- `L book` prints the shelf and counts as a use only when the slip exists.
- Only a new book on a full board throws a slip away.

> **Note:** Changing the shelf of a book already on the board never removes another slip.

## Coming Up With The Solution

### Example 1: a board of two with an update

With room for 2, write books 5 and 6, then write 5 again with a new shelf. Now 6 is the oldest. Writing book 7 throws 6 away, and 5 stays.

**Why this example?** It shows that an update also counts as a use.

### Brute force

Keep a list with the oldest slip first and scan it for every operation. With 25000 slips and 25000 operations this is hundreds of millions of steps.

### Optimal

Keep a map from book to a node in a chain that links both ways. The chain is ordered by last use. On a hit, unhook the node and join it at the fresh end. When the chain is too long, remove the node at the old end and its map key. Two dummy end nodes, or one circle through a dummy, remove all special cases.

## Writing The Solution

Make one `BoardSlips`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:librarian-desk-board-slips-run]]

The time complexity is O(q) and the extra space is O(capacity).

Common mistake: forgetting to move the slip on a successful `lookUp` or on an update.

**A map finds, a two-way chain orders.**
