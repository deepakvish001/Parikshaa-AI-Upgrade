## Problem

**Find the largest earning with a shortest trip length and a forced rest after each trip.**

```text
Input        Output
5 2 1        18
3 4 -1 5 6
```

Days 1-2 and days 4-5 are two trips of 2 days with 1 day of rest between them. They earn 7 + 11 = 18.

## Understand The Problem

- `m` is the fewest days in one trip.
- `r` is the fewest harbour days between two trips.
- The answer is at least 0.

> **Note:** A trip cannot be judged day by day until it is long enough. It is easier to choose its first and last day together.

## Coming Up With The Solution

### Example 1: a long trip against two short ones

With m 2, r 0 and catches 4, 4, -10, 4, 4, two trips give 16. With r 2 only one of those pairs fits, so the best is 8.

**Why this example?** It shows that the rest rule, not only the bad day, decides between the plans.

### Brute force

Try each set of sea days and check every trip and gap. There are 2 to the power n sets.

### Optimal

Let `best[i]` be the answer for the first `i` days. Day `i` is in harbour, giving `best[i-1]`, or a trip over days `j+1` to `i` ends there, giving `best[j-r] + pre[i] - pre[j]`, where `j` is at most `i-m`. A negative `j-r` means nothing came before, so use 0. The part that depends on `j` is `best[j-r] - pre[j]`, so one running maximum is enough.

## Writing The Solution

Read the input, call `bestHaul`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:long-trips-and-harbour-rest-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `best[j]` for the money before a trip. That skips the rest days.

**Split a formula into an end part and a start part, then keep the best start.**
