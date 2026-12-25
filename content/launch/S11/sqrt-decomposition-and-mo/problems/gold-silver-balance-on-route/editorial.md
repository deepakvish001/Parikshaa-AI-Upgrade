## Problem

**For each route between two rooms, count the years that have equally many gold and silver coins on it.**

```text
Input         Output
6 4           1
1 2 1 3 3 4   1
GGSGSG        0
1 1 2 2 3     0
4 5
1 6
1 4
3 6
```

On the route 4, 2, 5 the year 3 appears once in gold and once in silver, and year 2 once in gold. So one year is in balance.

## Understand The Problem

- Both end rooms belong to the route.
- A year with no coin on the route does not count.
- The routes are only asked, nothing ever changes.

> **Note:** The balance of a year cannot be found by combining answers of two halves, so the coins of the route must be counted.

## Coming Up With The Solution

### Example 1: a fork under the entrance

Rooms 2 and 3 hang under room 1. The tour is 1, 2, 2, 3, 3, 1. The route from 2 to 3 is the stretch from the exit of 2 to the entry of 3: rooms 2 and 3. Room 1, where the route turns, is missing and must be added. The route from 1 to 3 is the stretch 1, 2, 2, 3, where room 2 appears twice and cancels.

**Why this example?** It shows both kinds of routes, with and without the extra room.

### Brute force

Walk every route and count. A route can have 30000 rooms and there are 25000 routes, far too slow.

### Optimal

Write each room on entry and on exit, a line of 2n places. If u is above v, the route is the stretch from the entry of u to the entry of v. Otherwise it is from the exit of u to the entry of v, plus the turning room, found with heavy paths. Sort the stretches in Mo order. A step toggles a room: add its coin if it is out, remove it if it is in. For each year keep one number, the lead of gold times 65536 plus the total; the year is in balance when this is above 0 and below 65536.

## Writing The Solution

Read the input, call `balancedYears`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gold-silver-balance-on-route-run]]

The time complexity is O((n + q) · √n) and the extra space is O(n + q).

Common mistake: forgetting the turning room, or adding every copy of a room that appears twice.

**A tour plus toggling turns paths into stretches.**
