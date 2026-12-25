## Problem

**Find the smallest number of flights, at most k, for which some route from 1 to n stays within the budget.**

```text
Input     Output
4 4 8 3   3
1 2 4
2 4 5
1 3 6
3 2 -3
```

With one flight airport 4 is not reachable. With two flights the fare is 9. With three it is 8, so the answer is 3.

## Understand The Problem

- Fares may be negative, so a longer route can be cheaper than a short one.
- Airports and flights may be repeated, so a paying loop may be used many times.
- The budget itself may be negative.

> **Note:** We do not want the cheapest route. We want the first number of flights that is cheap enough.

## Coming Up With The Solution

### Example 1: paying for one more flight

Take 3 airports with flights 1 to 3 costing 10, 1 to 2 costing 2 and 2 to 3 costing 2, and budget 5. One flight gives 10, which is too much. Two flights give 4, so the answer is 2.

**Why this example?** The shortest route is over budget while a longer one fits.

### Brute force

Try all routes of one flight, then of two, and so on. With many flights leaving each airport the number of routes multiplies with every step, so it cannot go far.

### Optimal

Keep the cheapest fare to each airport using at most j - 1 flights. For round j, copy that list, then for every flight u to v offer old[u] + w to v in the copy. The copy now holds the best fares with at most j flights. After each round, check airport n against the budget and return j the first time it fits. There are at most k rounds of m flights, about a million steps.

## Writing The Solution

Read the input, call `fewestFlights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-flights-within-budget-run]]

The time complexity is O(k · m) and the extra space is O(n + m).

Common mistake: updating one list in place. A fare written early in the round can be used again in the same round, which counts two flights as one.

**Each Bellman-Ford round adds exactly one more flight, as long as you read from the previous round.**
