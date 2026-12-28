## Problem

**Guess every dinner from the other dinners of its mess, and compare the honest error with the kind one.**

```text
Input          Output
2              19.000000 8.000000 16.000000 13.000000 4.000000
5 20           38.800000 16.000000
3 1 3 3 1      5.000000 3.000000 3.000000
10 4 16 22 8   5.333333 0.000000
3 5
7 2 2
9 3 3
```

The first dinner of mess 3 ate 10. The others ate 16 and 22, so the guess is 19 and the miss is 9.

## Understand The Problem

- Each row gets its own guess, so rows of one mess can have different guesses.
- `honest` leaves the row out, `kind` keeps it in.
- The mess numbers are only names. They can have holes and be very large.

> **Note:** In a mess with $c$ dinners the honest miss is exactly $c / (c - 1)$ times the kind one. With 2 dinners it is double; with 1000 the two are almost the same.

## Coming Up With The Solution

### Example 1: a small mess

One mess with 6, 9 and 15. The total is 30, the count 3. The guesses are 24 / 2 = 12, 21 / 2 = 10.5 and 15 / 2 = 7.5. The misses are 6, 1.5 and 7.5, the squares 36, 2.25 and 56.25, so `honest` is 31.5. With the average 10 the squares are 16, 1 and 25, so `kind` is 14.

**Why this example?** Three rows are enough to see that each guess moves away from the row it leaves out.

### Brute force

Collect the other dinners again for each row. In one mess with 40,000 dinners that is 1.6 billion looks.

### Optimal

The total without one row is the total minus that row, and the count goes down by one. So add up each mess once, with small numbers 0, 1, 2 in place of the mess names. Then hand the total and the count back to the rows by indexing, and one formula gives all guesses. Rows whose count is 1 take the fallback, so never divide by 0 for them.

## Writing The Solution

Read the input, call `judge_by_others`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Taking the row out of the total and still dividing by the full count. Every guess becomes too small.

**To leave one out, subtract it; do not start again.**
