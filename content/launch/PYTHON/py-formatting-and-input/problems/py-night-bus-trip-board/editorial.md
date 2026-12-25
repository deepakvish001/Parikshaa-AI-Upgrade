## Problem

**From a text log with empty lines, what are the share, the left money, the rounded cost and the largest cost after each trip?**

```text
Input     Output
100 3 0   33 1 100 100
          4 1 10 100
9 2 0     -7 3 -20 100
-25 4 0   0
END
```

The empty line is not a trip. 100 shared by 3 gives 33 and 1 left. The cost 9 is smaller than 100. The refund -25 shared by 4 gives -7 with 3 left, and rounds to -20.

## Understand The Problem

- Every word arrives as text.
- Refunds make the cost negative.
- The largest cost is over all trips so far.

> **Note:** the largest cost can be negative, so it cannot start at 0.

## Coming Up With The Solution

### Example 1: two refunds

Take the lines `-45 4 1` and `-60 9 0`. The first cost is -25: `-25 // 4` is -7, 3 is left, -25 rounds to -20 and it is the largest so far. The second cost is -60: `-60 // 9` is -7, 3 is left, it rounds to -60, and the largest stays -25.

**Why this example?** all costs are below zero, which breaks a largest value that starts at 0.

### Brute force

Store every cost, then for each trip walk through all earlier costs to find the largest one. It is plainly correct, but with 40000 trips it makes about 800 million comparisons.

### Optimal

Split each line; an empty list means an empty line. Turn all three words into numbers, so that `night` is 0 or 1 and can be added to the night count and multiplied by 20. Keep `best` in one variable that starts as `None`, and replace it when the new cost is larger. Python's `//` rounds down and `%` stays between 0 and `people - 1`, also for refunds. `round(cost, -1)` sends a cost ending in 5 to the even ten, so 25 gives 20 and 35 gives 40.

## Writing The Solution

Read the input, call `trip_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: testing the word `"0"` as a truth value, which makes every trip a night trip.

**Convert input first, then trust Python's rules for negative numbers and halves.**
