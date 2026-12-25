## Problem

**Choose and order fields so that each chosen one is finished by its due day, for the most pay.**

```text
Input    Output
4        130
3 7 60
2 2 30
5 6 50
2 9 40
```

Fields 2, 1 and 4 use 7 days and finish on days 2, 5 and 7, each before its due day. They pay 130.

## Understand The Problem

- Each field is cut once or refused.
- A field must end by day `due[i]`, not only start by then.
- Idle days do not help.

> **Note:** Each field has its own limit, not one shared capacity.

## Coming Up With The Solution

### Example 1: order decides what fits

Field A takes 3 days, due day 8. Field B takes 2 days, due day 2. A then B ends B on day 5, which is late. B then A ends on days 2 and 5, and both pay.

**Why this example?** The same two fields work in one order and fail in the other.

### Brute force

Try every order and take a field when it still ends in time. With 100 fields the number of orders is beyond reach.

### Optimal

If a set of fields can all be on time, it can also be cut in order of due day. So sort by due day. Now `best[t]` is the most pay using `t` days with the fields seen so far. A field may be the last one only if it ends at `t` no later than its due day. So loop `t` from `due` down to `days`. The answer is the largest entry. The work is at most a million steps.

## Writing The Solution

Read the input, call `bestPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:harvest-jobs-before-their-due-run]]

The time complexity is O(n log n + n · D), D is the largest due day and the extra space is O(D).

Common mistake: running the table without sorting, or letting every field use totals up to the latest due day.

**With deadlines, sort by deadline first, then run a 0/1 knapsack on time.**
