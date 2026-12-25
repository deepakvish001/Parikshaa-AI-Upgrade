## Problem

**Find the smallest number of first trips that can empty every row.**

```text
Input       Output
5 5         4
3 5 4 2 1
1 3 3
2 4 2
1 2 4
4 5 1
1 5 2
```

With 4 trips, row 5 gets 1 from trip 4, and every other row already has enough. With 3 trips row 5 gets nothing.

## Understand The Problem

- A trip may take less than `v`, so a row only needs enough total capacity.
- Trips cannot be skipped or reordered: the answer is a prefix of the list.
- The answer is `0` when all rows start empty.

> **Note:** Rows do not compete with each other, because the choice is separate for every row.

## Coming Up With The Solution

### Example 1: three rows and three trips

Rows 2, 4 and 1. Trips are rows 1 to 2 with 2, rows 2 to 3 with 2, rows 3 to 3 with 5. Row 1 takes trip 1 and is done. Row 2 has 2 and needs 4, so it takes trip 2. Row 3 has 2 and needs 1. The answer is 2.

**Why this example?** One trip taken for row 2 also serves row 3, so work is shared and no trip is counted twice.

### Brute force

Apply the trips one at a time to every covered row, and check whether all rows are empty. With 25000 rows and 25000 trips that is about 600 million steps.

### Optimal

A row is fine when the capacity of the trips covering it reaches `h[i]`. Go row by row. The trips needed for earlier rows are compulsory anyway, so keep them and take more only while `cur < h[i]`. Each new trip goes into a difference array from `max(l, i)` to `r`; trips that end before row `i` are ignored. The pointer `k` never moves back, so the time is `O(n + q)`. The sum can pass 32 bits.

## Writing The Solution

Read the input, call `fewestTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-first-trips-to-clear-f-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: Adding a trip to the current row when the trip starts further right.

**Take the next trip only when the current position forces you to.**
