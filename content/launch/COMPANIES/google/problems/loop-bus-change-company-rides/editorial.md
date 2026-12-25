## Problem

**Find the fewest rides from stop 1 to stop n when the company must change after every ride.**

```text
Input       Output
5 4         3
1 2 1 2
1 2 2 5
2 3 2 3 4
1 2 4 5
```

Ride 1 to stop 2, ride 2 to stop 4 with company 2, ride 3 to stop 5. The direct route from stop 2 has company 1 again.

## Understand The Problem

- A route is a set of stops; one ride can join any two of them.
- Only the last company matters for the next ride.
- You may get off where you boarded.

> **Note:** The graph is not the stops alone. The same stop with a different last company is a different situation.

## Coming Up With The Solution

### Example 1: the later arrival wins

Stop 4 is one ride away by company 1, and three rides away by company 2. The road to the end leaves stop 4 with company 1. So the first arrival is useless, and the answer is 4 rides.

**Why this example?** A search that visits every stop once would answer -1 here.

### Brute force

Keep every pair of stop and company. A busy stop with 60000 routes of 60000 companies is then scanned 60000 times, which is far too slow.

### Optimal

Run breadth first search on pairs of stop and last company. Two facts keep it small. First, take each route only once: the first state that may board it gives every one of its stops the best time for that company. Second, a stop needs only its first company and the first different one. The first arrival opens every route except those of its own company, and the second opens the rest. So each stop is scanned at most twice.

## Writing The Solution

Read the input, call `minRides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:loop-bus-change-company-rides-run]]

The time complexity is O(n + m + L) and the extra space is O(n + m + L).

Common mistake: marking a route as used when the card forbids it, or storing two arrivals of the same company.

**With a rule on the previous move, keep the two best arrivals of different kinds.**
