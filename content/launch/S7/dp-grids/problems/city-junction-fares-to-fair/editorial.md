## Problem

**Find the cheapest trip from the top-left to the bottom-right junction when each road has a fare.**

```text
Input   Output
2 3     10
4 1
2 6
3 9 5
```

East, east and south cost 4, 1 and 5, a total of 10, which is the smallest of the three routes.

## Understand The Problem

- There are `n × (m - 1)` east roads and `(n - 1) × m` south roads.
- You pay only for roads you use.
- Autos never go west or north.

> **Note:** The two kinds of road are given separately, so check the indexes with care.

## Coming Up With The Solution

### Example 1: a square block

Take a 2 by 2 town with east fares 3 and 2, and south fares 1 and 8. Junction (0,1) costs 3 and junction (1,0) costs 1. The last junction is the smaller of 1 + 2 = 3 and 3 + 8 = 11, so 3.

**Why this example?** It shows each of the two ways into one junction with its own road.

### Brute force

Try both roads at every junction. With 200 rows and columns the number of routes has about 119 digits.

### Optimal

Every junction is entered from the west or from the north. The cheapest cost there is the smaller of `west cost + east road` and `north cost + south road`. Fill row by row; one array of length `m` holds the row above and then the current row.

## Writing The Solution

Read the input, call `cheapestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:city-junction-fares-to-fair-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: always taking the cheaper road in front, which can lead to costly roads later.

**When prices sit on the moves, add the price of the move you used.**
