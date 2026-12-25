## Problem

**Count the pairs (rows, students per row) that multiply to n and respect both limits.**

```text
Input     Output
30 5 15   3
```

For 30 students with at most 5 rows and 15 in a row, only 2, 3 and 5 rows work. One row would need 30 students in it, and 6 rows are already more than allowed.

## Understand The Problem

- Every student stands somewhere, so rows times students per row equals `n`.
- The two numbers of a shape are ordered: the first is the number of rows.
- The answer can be `0`, for example when both limits are very small.

> **Note:** The numbers go up to 10^12, so 32-bit integers are not enough.

## Coming Up With The Solution

### Example 1: a square number of students

Take 36 students with no useful limit. The divisor pairs are (1, 36), (2, 18), (3, 12), (4, 9) and (6, 6). Each of the first four pairs gives two shapes, one for each order. The pair (6, 6) gives only one. So there are 9 shapes.

**Why this example?** It has a square pair, which is the one place where counting two orders goes wrong.

### Brute force

Try every number of rows from 1 to n and check it. With n near 10^12 that is about 10^12 checks, far too slow.

### Optimal

Divisors come in pairs. If `d * e = n` and `d <= e`, then `d * d <= n`. So every pair has its smaller number at or below the square root of `n`. Try each `d` while `d * d <= n`. If `d` divides `n`, set `e = n / d`. Test `d` rows of `e`, and if `d` and `e` differ, test `e` rows of `d` too. This is at most a million steps.

## Writing The Solution

Read the input, call `countShapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-school-ground-student-re-run]]

The time complexity is O(sqrt n) and the extra space is O(1).

Common mistake: counting both orders of the middle pair of a square number, so one shape is counted twice.

**Walk to the square root and take the partner of every divisor you meet.**
