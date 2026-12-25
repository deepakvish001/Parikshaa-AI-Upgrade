## Problem

**Find the fewest flights from city 1 to city n that respect the airline rule.**

```text
Input   Output
6 6 2   4
1 2 1
2 3 1
3 6 1
2 5 2
5 3 1
4 6 2
```

The short trip needs three airline 1 flights in a row, more than 2. Going through city 5 puts airline 2 in between, so 4 flights work.

## Understand The Problem

- Flights are one-way edges with a colour, the airline.
- The rule looks at consecutive flights only.
- A city may be visited again, which can be needed to change the run.

> **Note:** The same city with a different last airline or run length is a different situation. That is why the nodes of the search are not cities.

## Coming Up With The Solution

### Example 1: a short road that is blocked

Take k = 1 with flights 1-2 by airline 1, 2-3 by airline 1, 2-4 by airline 2 and 4-3 by airline 1, and city 3 as the goal. The two-flight trip repeats airline 1. The trip 1, 2, 4, 3 uses 1, 2, 1, so the answer is 3.

**Why this example?** It shows that the nearest way in cities is not always allowed.

### Brute force

Remember the whole list of the last k airlines with each city. With k = 10 there are up to 59049 lists per city, too many.

### Optimal

Only the last airline and the length of its run decide what may come next. Search level by level over (city, airline, run). From a state, a flight of the same airline gives run + 1, and is skipped when that passes k; another airline gives run 1. Mark each state once. The first state that sits in city n gives the answer.

## Writing The Solution

Read the input, call `fewestFlights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flights-same-airline-run-limit-run]]

The time complexity is O((n + m) · 3 · k) and the extra space is O(n · 3 · k).

Common mistake: marking only the city as visited. The first arrival may have a long run, while a later one could continue.

**When a rule depends on the past, put just enough of the past into the node.**
