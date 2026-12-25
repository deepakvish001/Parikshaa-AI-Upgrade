## Problem

**How can one function report the total, the best profit and its day together?**

```text
Input          Output
2              90 50 3
4              -16 -2 2
30 -10 50 20
3
-5 -2 -9
```

For 30 -10 50 20 the total is 90 and 50 sits on day 3. For -5 -2 -9 the total is -16 and the largest number is -2, on day 2.

## Understand The Problem

- The three result variables belong to `main`; the function receives their addresses.
- Every call must set all three, because they still hold the previous record's answers.
- `total` is `long long`, since many large profits do not fit in an `int`.

> **Note:** among equal best days the latest one is reported.

## Coming Up With The Solution

### Example 1: losses with a tie

Take -6 -2 -2. Set `*total` to 0, `*best` to -6 and `*bestDay` to 1. Day 2 is larger, so the best becomes -2 on day 2. Day 3 is equal, and `>=` moves the day to 3. The total ends at -10.

**Why this example?** it needs a negative start value and the tie rule at the same time.

### Brute force

Three separate functions could return the sum, the maximum and the day. They walk the record three times and repeat the same loop. A global variable for each result would also work, but then the caller cannot choose where the answers go.

### Optimal

Give the function one address per result. First set `*total` to zero and take `profit[0]` as the best, on day 1. Then walk through the days once, adding each profit to `*total`. When a profit is at least as large as `*best`, store it and its day. The work is proportional to the number of days, and only a loop counter is used besides the results.

## Writing The Solution

Read the input, call `weekReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total n) and the extra space is O(1).

Common mistake: starting `*best` at 0, which reports a profit that never happened when every day is a loss.

**One pointer for each answer, and set every answer before you use it.**
