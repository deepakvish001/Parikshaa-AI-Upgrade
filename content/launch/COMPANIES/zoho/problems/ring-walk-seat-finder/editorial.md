## Problem

**Find the seat of ticket `k` when a huge grid is numbered ring by ring, with the direction changing every ring.**

```text
Input   Output
3 4 4   1 1
1       1 4
4       3 2
8       2 3
12
```

The outer ring of 3 by 4 holds 10 tickets. The inner part is one row of 2 seats, so tickets 11 and 12 are at columns 2 and 3 of row 2.

## Understand The Problem

- Rows and columns are counted from 1.
- Odd rings turn right first, even rings go down first.
- The grid can have 10^18 seats, so it can never be stored.

> **Note:** All counts need 64-bit integers, and `BigInt` in JavaScript.

## Coming Up With The Solution

### Example 1: a 4 by 4 ground

Ring 1 holds tickets 1 to 12. The rest is 2 by 2 and starts at row 2, column 2. It is ring 2, so it goes down first: ticket 13 is (2, 2), 14 is (3, 2), 15 is (3, 3) and 16 is (2, 3).

**Why this example?** It shows that the second ring runs the other way round.

### Brute force

Walk the grid seat by seat and remember every seat. That is up to 10^18 steps. Even jumping one ring at a time can take 5 × 10^8 steps for one query.

### Optimal

After `d` rings are removed, a rectangle of `(R - 2d)` by `(C - 2d)` is left. So the seats before ring `d` are `R·C` minus its area. This grows with `d`, so binary search the largest `d` with fewer than `k` seats before it. The offset inside the ring is what remains. A single row or column is read straight. Otherwise compare the offset with the side lengths in clockwise order. An anticlockwise walk is the mirror of a clockwise one across the diagonal: swap height and width first, then swap row and column of the result.

## Writing The Solution

Read the input, call `findSeat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-walk-seat-finder-run]]

The time complexity is O(q log(min(R, C))) and the extra space is O(1) besides the input.

Common mistake: forgetting that the innermost ring can be only one line.

**Count what lies outside, and search for the ring instead of walking to it.**
