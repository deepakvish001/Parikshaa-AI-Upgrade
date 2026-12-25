## Problem

**For every day, give the average of the last k days and the largest value so far.**

```text
Input        Output
1            4.0000 4
5 3          7.0000 10
4 10 1 1 1   5.0000 10
             4.0000 10
             1.0000 10
```

With k = 3, day 4 looks at 10, 1, 1 and averages 4, but the best still comes from all days and is 10.

## Understand The Problem

- The average forgets old days; the best never does.
- Early days have fewer than k rows and still need an answer.

> **Note:** by default `rolling(k)` gives no value until it has k rows.

## Coming Up With The Solution

### Example 1: a tiny shed

Take litres 2, 8, 5 and k = 2. Day 1 has only one row, so avg is 2 and best is 2. Day 2 averages 2 and 8 to get 5, and best is 8. Day 3 drops the 2, averages 8 and 5 to get 6.5, and best stays 8.

**Why this example?** it shows the short first window and a best that does not fall.

### Brute force

Slice the last k rows for every day and average the slice, and keep the maximum by looking back over all days. With 20000 days and a large k that is hundreds of millions of steps.

### Optimal

A rolling window updates its sum when one row enters and one leaves, so each day costs constant work. `min_periods=1` lets the first days answer with what they have. The running maximum is `cummax()` or `expanding().max()`, which only needs the previous maximum and the new value.

## Writing The Solution

Read the input, call `milk_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the same window for both numbers, so a great day is forgotten after k days.

**A fixed window forgets, a growing window remembers.**
