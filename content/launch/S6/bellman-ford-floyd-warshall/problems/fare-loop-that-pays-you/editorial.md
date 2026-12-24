## Problem

**Decide whether some round trip in the flight network has a total net fare below zero.**

```text
Input    Output
3 3      YES
1 2 2
2 3 -4
3 1 1
```

Flying 1, 2, 3 and back to 1 costs 2, then -4, then 1. The total is -1, so the answer is YES.

## Understand The Problem

- Flights are one-way, and the loop may start at any airport.
- Only a total strictly below zero counts.
- A single flight from an airport to itself is also a loop.

> **Note:** A negative fare by itself is not a problem. What matters is whether you can come back and still be ahead.

## Coming Up With The Solution

### Example 1: two flights there and back

Take airports 1 and 2 with a flight 1 to 2 costing 3 and a flight 2 to 1 costing -5. Both start at 0. Airport 1 drops to -5, then airport 2 to -2, then airport 1 to -7, and this never stops.

**Why this example?** It shows that a paying loop keeps lowering values for ever.

### Brute force

List every loop without repeated airports and add up its fares. The number of loops grows like a factorial, so this only works for a handful of airports.

### Optimal

Give each airport the value 0, which means a trip may begin there for free. Lower values along flights, pass after pass. If there is no paying loop, the best value of each airport comes from a route of at most n - 1 flights, so pass number n changes nothing. If pass n still lowers something, a paying loop must exist. You may stop as soon as a pass is quiet.

## Writing The Solution

Read the input, call `hasPayingLoop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fare-loop-that-pays-you-run]]

The time complexity is O(n · m) and the extra space is O(n).

Common mistake: starting only from airport 1 with infinity elsewhere. A loop in a part of the network that airport 1 cannot reach is then never seen.

**A value that still falls after n - 1 passes is the sign of a negative cycle.**
