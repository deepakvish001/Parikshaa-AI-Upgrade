## Problem

**Count the routes from station 1 to station n that pass at least one inspection station.**

```text
Input      Output
8 9        4
01111000
1 2
1 3
2 4
3 4
4 5
4 6
5 8
6 8
1 7
```

From 1 to 4 there are 2 ways, from 4 to 8 there are 2 ways, so 4 routes. All pass station 4. The belt to station 7 leads nowhere.

## Understand The Problem

- A route follows belt directions.
- Stations 1 and n can be inspection stations.
- A route with several inspections counts once.

> **Note:** Station numbers say nothing about the order of work; a belt may go from station 3 to station 2.

## Coming Up With The Solution

### Example 1: two ways, one inspected

Belts 1-2, 2-4, 1-3, 3-4 and only station 3 inspects. Station 2 has 1 raw route, station 3 has 1 safe route. Station 4 gets 1 raw and 1 safe, so the answer is 1.

**Why this example?** It shows that the two kinds of routes must be kept apart until the end.

### Brute force

Walk every route one by one. With a fork after every few stations, the number of routes doubles again and again.

### Optimal

Order the stations so that every belt goes forward: repeatedly take a station with no unprocessed incoming belt. Keep `raw`, the routes from 1 that have not passed inspection, and `safe`, those that have. Start with `raw[1] = 1`. When a station is taken, if it inspects, add `raw` to `safe` and set `raw` to 0. Then add both counts to every next station, modulo 1000000007. The answer is `safe[n]`.

## Writing The Solution

Read the input, call `inspectedRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:factory-belt-routes-through-in-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: leaving the old count in `raw` at an inspection station, so routes are counted twice.

**When a path must meet a condition, keep one count for each state and walk the DAG in topological order.**
