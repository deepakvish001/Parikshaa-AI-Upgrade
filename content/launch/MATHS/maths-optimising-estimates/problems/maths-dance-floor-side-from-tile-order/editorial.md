## Problem

**For each order, find the smallest side whose squares plus spares give exactly `n`.**

```text
Input   Output
1       5
40 3
```

With rate 3, side 5 has 25 tiles and a digit sum of 5, so 15 spares. The order is 40.

## Understand The Problem

- An order is `x · x + k · s(x)`.
- `s(x)` is the sum of the digits of `x`, so it stays very small.
- The order does not grow with `x` in a regular way: a larger side can give the same order.

> **Note:** Because the order goes up and down, binary search on `x` is wrong.

## Coming Up With The Solution

### Example 1: two sides, one order

With rate 48, side 9 gives 81 + 48 · 9 = 513. Side 15 gives 225 + 48 · 6 = 513 as well. The digit sum fell from 9 to 6 while the square grew. The answer is 9.

**Why this example?** It shows that several sides can fit and that the larger digit sum belongs to the smaller side.

### Brute force

Try `x` = 1, 2, 3 and so on until `x · x` reaches `n`. That can be a billion tries for one sheet.

### Optimal

First bound the unknown part. `x · x < n`, so `x` is at most the whole root of `n`, which has at most 10 digits. So `s(x)` is at most 90. Now turn the search around: fix `s`. Then `x · x = n − k·s`, so `x` can only be the root of that number. Check that the root is exact and that its digits add to `s`. Go from the largest `s` down, because a larger `s` leaves a smaller square and so a smaller side. Use an exact integer square root: take the floating root and then correct it by 1 while needed.

## Writing The Solution

Read the input, call `floorSide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-dance-floor-side-from-ti-run]]

The time complexity is O(d) per sheet, d = 9 · (digits of sqrt(n)) ≤ 90 and the extra space is O(1).

Common mistake: trusting the floating square root, or returning the first fit while `s` goes upwards.

**When one unknown is tiny, loop over it and solve for the big one.**
