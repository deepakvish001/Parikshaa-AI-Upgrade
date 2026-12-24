## Problem

**Find the cheapest trip from airport 1 to every airport, paying a fee at each airport where you change planes.**

```text
Input       Output
5 4         0 4 9 14 -1
7 3 2 9 1
1 2 4
2 3 2
1 3 10
3 4 3
```

Airport 2 costs 4. Airport 3 costs 4 + 3 + 2 = 9 through airport 2. Airport 4 costs 9 + 2 + 3 = 14. Airport 5 has no incoming flight.

## Understand The Problem

- The fee is for changing planes, so it applies only in the middle of a trip.
- Flights are one way.
- Costs can be much larger than a 32-bit number, so use 64 bits.

> **Note:** The same airport can be free for one trip and costly for another: free as the end, costly as a middle stop.

## Coming Up With The Solution

### Example 1: a short chain with a tempting direct flight

Take fees 0, 8, 0 and flights 1 to 2 for 2, 2 to 3 for 2, and 1 to 3 for 11. Airport 2 costs 2. Going on from 2 adds its fee: 2 + 8 + 2 = 12. The direct 11 wins for airport 3.

**Why this example?** It shows that airport 2 is cheap to reach but costly to pass through.

### Brute force

Keep improving answers by scanning all flights until nothing changes. A long chain listed backwards needs about 30000 scans of 30000 flights, too slow.

### Optimal

Charge the fee when leaving an airport: from `u`, a flight costs `p + f[u]`, and from airport 1 just `p`. All these costs are not negative, so Dijkstra works. Take the airport with the smallest waiting cost from a min-heap, fix it, and push its flights. An airport that is never taken gets -1.

## Writing The Solution

Read the input, call `cheapestFares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:airline-tickets-with-layover-f-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: adding the fee of the airport you arrive at. Then the last airport is charged although you do not change planes there.

**Put a node's cost on its outgoing edges when it counts only for passing through.**
