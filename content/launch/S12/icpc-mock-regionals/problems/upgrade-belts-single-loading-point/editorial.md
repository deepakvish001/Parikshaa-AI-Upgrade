## Problem

**Find the smallest power that gives a station from which all stations are reachable, and count such stations.**

```text
Input   Output
4 3     4 1
1 2 5
3 2 4
3 4 7
```

Power 4 makes only the belt 3→2 two-way, and then station 1 reaches everything.

## Understand The Problem

- A controller makes all belts with a small enough rating two-way at once.
- A larger power never removes a route.
- The count is taken at the smallest working power.

> **Note:** Because power only adds routes, the test "some station works" turns from no to yes once.

## Coming Up With The Solution

### Example 1: finding the candidate

Belts 2→1 and 2→3. Search from 1 finds only 1. Station 2 is new, and its search finds 3. The last root is 2. It reaches 1, 2 and 3, and only 2 can reach 2.

**Why this example?** The first root is not a good station here, so the last one matters.

### Brute force

Try every power and search from every station: far too slow.

### Optimal

Binary search over 0 and the ratings. For one power, start a search from every station that is still unvisited. Suppose a good station exists. The search that first visits it also visits everything left, so it is the last search. Its root reaches the good station, so the root is good too. Check the last root with one more search. If it works, the good stations are exactly those that can reach the root, found by one search on reversed belts. If the largest rating fails, print -1.

## Writing The Solution

Read the input, call `cheapestPower`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:upgrade-belts-single-loading-p-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: testing from station 1 only, or taking the first root.

**In a directed graph, the last search root is the only possible "reaches all" vertex.**
