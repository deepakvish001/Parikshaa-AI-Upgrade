## Problem

**Measure how well a given line fits: the total of the squared misses, the worst row, and its miss.**

```text
Input         Output
1             5.000000000 3 2.000000000
4 0.50 1.00
2 4 6 10
3 3 4 8
```

The guesses for heights 2, 4, 6, 10 are 2, 3, 4, 6. Only rows 0 and 3 are missed, by 1 and 2, so the total is 1 + 4 = 5 and row 3 is the worst.

## Understand The Problem

- A leftover is also called a residual. It is real minus guess, not the other way round.
- Squares make misses on both sides count, and a miss twice as big counts four times.
- The worst row is judged without the sign but reported with it.

> **Note:** A small total over many rows can still hide one terrible row. That is why the worst row is worth printing beside the total.

## Coming Up With The Solution

### Example 1: three shirts

Line 3x + 1, heights 1, 2, 3, cloth 6, 4, 10. The guesses are 4, 7, 10 and the leftovers 2, -3, 0. The total is 4 + 9 + 0 = 13. The worst row is 1 with -3.

**Why this example?** Its largest leftover with a sign is 2, but the farthest one is -3.

### Brute force

Go over the rows with a loop, keep a running total and the farthest leftover so far. It is right, and slow only because of the Python loop.

### Optimal

Work out all leftovers as one array. Square and add for the total. The place of the largest absolute value is the worst row, and the first place wins a tie by itself. Read the signed value at that place.

## Writing The Solution

Read the input, call `leftovers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Looking for the largest leftover without removing the sign. Then a uniform with far too much cloth guessed is never found.

**Keep the signs in the array and drop them only for the comparison.**
