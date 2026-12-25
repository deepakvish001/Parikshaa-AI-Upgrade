## Problem

**Count the days whose felt temperature is at least the limit.**

```text
Input         Output
4 36          2
32 35 30 36
80 50 70 40
```

Day 1 is 32 with humidity 80, so it gains 5 and feels like 37. Day 4 has humidity 40, so it stays 36. These two reach 36.

## Understand The Problem

- `t[i]` and `h[i]` belong to the same day `i`.
- The extra degrees appear only when humidity is above 60.
- A day that feels exactly like `limit` counts.

> **Note:** Whole-number division drops the remainder, so humidity 63 adds nothing and 64 adds one degree.

## Coming Up With The Solution

### Example 1: three monsoon days

Take limit 34 and days (30, 76), (34, 20), (31, 68). The first gains 4 and feels like 34, so it counts. The second stays 34 and counts. The third gains 2 and feels like 33, so it does not. The answer is 2.

**Why this example?** It has a humid day, a dry day and a day just below the limit.

### Brute force

Make a new list of felt temperatures and count in a second pass. It is also O(n), and for 1000 days it is quick, but the extra list is not needed.

### Optimal

Write a function that takes one temperature and one humidity and returns the felt value. Loop over the days, call it, and add 1 when the result is at least the limit.

## Writing The Solution

Read the input, call `hotDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sticky-days-feels-like-count-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using the formula even when humidity is 60 or less, which lowers the felt value of dry days.

**A small helper function keeps the counting loop easy to read.**
