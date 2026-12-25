## Problem

**Find the row and the seat of token k in a hall whose rows take a and b students in turn.**

```text
Input   Output
3       1 2
4 3 2   2 2
4 3 6   3 1
4 3 8
```

With rows of 4 and 3 seats, two rows hold 7 students, and token 8 begins the third row.

## Understand The Problem

- Odd rows have `a` seats and are filled from the left.
- Even rows have `b` seats and are filled from the right.
- The seat number is always counted from the left.

> **Note:** The token can be 10^15, so walking over the rows one by one can never finish.

## Coming Up With The Solution

### Example 1: narrow rows

Take `a = 2`, `b = 3`, `k = 9`. A pair of rows holds 5. One full pair passes, and `r = 3`. It is past the 2 seats of the odd row, so it is row 4, and the seat is `3 - (3 - 2) = 2`.

**Why this example?** The student lands in an even row, where the direction matters.

### Brute force

Take away the size of each row from the token until it fits. This is easy to see, but with rows of one seat it is 10^15 steps.

### Optimal

Every pair of rows holds `a + b` students. So `(k - 1) / (a + b)` counts the full pairs before the student, and the remainder `r` is the place inside the pair, starting from 0. If `r < a`, the seat is `r + 1` in the odd row. Otherwise the student is number `r - a` in the even row, counted from the right, so the seat is `b - (r - a)`.

## Writing The Solution

Read the input, call `findSeat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-hall-zigzag-seat-finder-run]]

The time complexity is O(t) and the extra space is O(1).

Common mistake: dividing `k` instead of `k - 1`, which breaks for the last student of each pair.

**For a repeating layout, count from 0, then divide.**
