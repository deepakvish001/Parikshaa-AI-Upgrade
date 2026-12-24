## Problem

**Choose two separate routes that together collect the most money.**

```text
Input   Output
3 3     32
1 5 5
5 0 5
5 5 1
```

One route takes the top and right sides, the other the left and bottom sides. They share only the two ends, and collect 32.

## Understand The Problem

- Both routes go from the top-left to the bottom-right, only right or down.
- They may not meet anywhere else.
- A negative number is a fee; the two shared ends count once.

> **Note:** A fee cannot be skipped by walking together, because the routes may not share. Since a route moves right or down by one each time, after `t` steps both are on the diagonal `row + column = t`.

## Coming Up With The Solution

### Example 1: a rich route that spoils the second

A route that winds through most of the big numbers can cut the town in two and leave the other procession only poor crossings. Two slightly less rich routes can give a larger total.

**Why this example?** It shows that choosing one route first is a mistake.

### Brute force

List all routes and try all pairs. A 70 by 70 town has far too many routes to even list.

### Optimal

Move both together. The state after `t` steps is the two rows `a` and `b`; each column is `t` minus the row. Keep `a < b`, so the routes never touch: two right or down routes that never share a crossing keep the same order. Each state comes from four earlier ones, as each route moved right or down. Add both boxes. At the last diagonal but one the two are beside the end, and the end money is added once. Only the previous diagonal is stored.

## Writing The Solution

Read the input, call `bestDonations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-processions-separate-roads-run]]

The time complexity is O((n + m) · n^2) and the extra space is O(n^2).

Common mistake: finding the best route, clearing it, and finding a second one.

**Two paths that must not meet are one state on a diagonal, with one kept strictly above the other.**
