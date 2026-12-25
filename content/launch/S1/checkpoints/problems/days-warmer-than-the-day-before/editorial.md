## Problem

**Count the days that are hotter than the day just before.**

```text
Input               Output
6                   3
30 32 32 29 31 35
```

The days are 30, 32, 32, 29, 31 and 35. The temperature rises from 30 to 32, from 29 to 31 and from 31 to 35, so the count is 3.

## Understand The Problem

- The numbers come in day order, one for each day.
- Only neighbouring days are compared.
- With one day there is nothing to compare, so the answer is 0.

> **Note:** Equal is not warmer. The comparison must be strictly greater.

## Coming Up With The Solution

### Example 1: a short week

Take the days 12, 15, 11, 11 and 18. Start with 12 as the previous day. 15 is higher, so the count is 1. 11 is lower than 15, so nothing changes. The next 11 is equal, so again nothing changes. 18 is higher than 11, so the count becomes 2.

**Why this example?** It has a rise, a fall and an equal pair, so every case shows up once.

### Brute force

Keep all the temperatures in a list and check every pair of neighbours. It is correct, but it stores numbers that are never needed again.

### Optimal

Read the first temperature as the previous one and set the count to 0. For every later day, read today's value. If it is greater than the previous one, add one. Then set the previous value to today. One pass and two variables are enough.

## Writing The Solution

Read the input, call `warmerDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:days-warmer-than-the-day-befor-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting to update the previous value inside the loop. Then every day is compared with the first day.

**To look one step back, carry one variable along.**
