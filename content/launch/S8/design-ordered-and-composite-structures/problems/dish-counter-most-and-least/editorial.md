## Problem

**Keep dish counts and name the hottest and coldest dish, with recency deciding ties.**

```text
Input   Output
9       1
O 5     1
O 8     8
H       2
O 5     8
L       1
C 5     5
H       1
D 5     8
H
```

Dish 8 wins the first tie because it arrived at 1 later. The cancel brings 5 back to 1, which makes 5 the newest there.

## Understand The Problem

- A dish with count 0 is not on the board.
- Reaching a count again makes the dish new at that count.
- `drop` can remove a large count at once.

> **Note:** A heap would cost a logarithm per call and would keep dead entries; the question asks for constant time.

## Coming Up With The Solution

### Example 1: two dishes around one cancel

Order 2, order 2, order 6. Counts: 2 has 2, 6 has 1. Cancel 2: both are at 1, and 2 arrived last, so hottest and coldest are both 2.

**Why this example?** One group disappears and the dish joins an existing group as its newest member.

### Brute force

Keep count and change time for every dish and search all of them for each question. With 30000 dishes and 30000 questions that is 900 million steps.

### Optimal

Link the non-empty counts in increasing order, with a sentinel 0. Each count keeps its dishes as a list with the newest at the end. To move up, insert `c + 1` right after `c`; to move down, insert `c - 1` right before it; remove a count when its list empties. The hottest is the tail of the last count, the coldest the tail of the first.

## Writing The Solution

Make one `DishBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:dish-counter-most-and-least-run]]

The time complexity is O(1) for each operation and the extra space is O(d + q).

Common mistake: inserting the lower count on the wrong side, or removing the old count before noting its neighbour.

**When values change by one, keep the values themselves in a linked list.**
