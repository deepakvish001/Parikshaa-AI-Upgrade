## Problem

**Find the first day on which two grids together can supply the need.**

```text
Input    Output
3 2 2    2
5 1 4    -1
1 2
2 3
1 1 10
1 3 11
```

Substation 1 alone has 5. After day 1 its grid has 6 and after day 2 it has 10. So need 10 is met on day 2, and 11 is never met.

## Understand The Problem

- Day 0 is before any line.
- One shared grid is counted once.
- Lines are only added.

> **Note:** The joint supply never falls: a merge can only bring more substations into the two grids.

## Coming Up With The Solution

### Example 1: two small grids

Take supplies 2, 3, 4, 5 and lines 1-2 then 3-4 then 2-3. For a = 1, b = 3 the joint supply is 6 on day 0, 9 on day 1, 14 on day 2 and 14 on day 3, when the two grids merge. A need of 10 is first met on day 2, and 15 never.

**Why this example?** It shows that the value can stay equal when the two grids join, but never drops.

### Brute force

Rebuild the grids day by day for every question: about 400 million steps.

### Optimal

Because the value only grows, each question's day can be binary searched. Do all searches together. In one round, group the questions by their middle day, then run through the lines once with a fresh DSU that keeps the total of each grid. When the replay reaches a group, test those questions and move low or high. About 15 rounds finish all searches.

## Writing The Solution

Read the input, call `firstDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-day-two-grids-enough-sup-run]]

The time complexity is O((n + m + q) log m · α) and the extra space is O(n + m + q).

Common mistake: adding the total twice when a and b have the same root.

**When one binary search needs a replay, share the replay among all questions.**
