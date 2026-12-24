## Problem

**For each question, find the first day the circle of u has at least s verified users.**

```text
Input       Output
5 4 4       1
1 0 1 1 0   3
1 2         2
3 4         -1
2 4
4 5
2 1
2 3
3 2
5 4
```

On day 1 users 1 and 2 meet, so user 2 has one verified friend. On day 3 the circles {1, 2} and {3, 4} join and hold three verified users. Four never happens.

## Understand The Problem

- Days are the order of the friendship lines.
- Day 0 is before any friendship.
- A circle includes the user.

> **Note:** Questions can be answered after all days are read, since the history stays.

## Coming Up With The Solution

### Example 1: two small circles

Users 1 and 2 are verified, 3 is not. Day 1 joins 3 and 1; day 2 joins 1 and 2. For question (3, 1) the answer is day 1, and for (3, 2) it is day 2. For (2, 2) it is day 2 as well.

**Why this example?** It shows that the history of a root before a user joined must not count.

### Brute force

Replay the days for every question and search the circle each day. This is far too slow for 30000 questions.

### Optimal

Join circles with union by size and do not compress paths. The tree then has height about log n. When a root gets a new child, store the day and the new verified count; store the day on the child too. A question starts at `u` and looks at the history of each node on the way up, only from the day the previous node joined it. Counts and days both only rise, so two binary searches find the first good entry.

## Writing The Solution

Read the input, call `firstDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:app-group-enough-verified-day-run]]

The time complexity is O((m + q) log n) and the extra space is O(n + m).

Common mistake: using path compression, or reading a parent's history from day 0.

**Keep the tree of merges, and the past stays searchable.**
