## Problem

**Count the right-and-down routes whose total catch divides by k.**

```text
Input   Output
2 3 3   1
1 2 3
4 1 2
```

The three routes total 8, 6 and 8. Only 6 divides by 3, so one route is fair.

## Understand The Problem

- A route uses only right and down moves.
- The first and last squares are always counted.
- The answer is a count of routes, taken modulo `1000000007`.

> **Note:** With up to 100 rows and columns, the number of routes is astronomically large, so you cannot list them.

## Coming Up With The Solution

### Example 1: a chart of two rows and two columns

Take the rows 1 2 and 3 4 with k equal to 2. One route goes right then down and catches 1 + 2 + 4 = 7. The other goes down then right and catches 1 + 3 + 4 = 8. Only 8 divides by 2, so there is 1 fair route.

**Why this example?** The two routes share their ends and differ in one square, which alone changes fairness.

### Brute force

Follow every route and test its total. The routes double with almost every step, about 10^58 on a full chart.

### Optimal

Fairness depends only on the total modulo k. So for each square count the routes that reach it with each remainder. Add the counts from the square above and the square to the left, then move each remainder forward by the fish in this square. The answer is the count with remainder 0 at the last square. One row of counts is enough, because a square only looks up and left.

## Writing The Solution

Read the input, call `fairRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trawler-catch-shares-equally-a-run]]

The time complexity is O(r · c · k) and the extra space is O(c · k).

Common mistake: forgetting to add the first square's fish when you start the counts.

**When only divisibility matters, keep the remainder, not the total.**
