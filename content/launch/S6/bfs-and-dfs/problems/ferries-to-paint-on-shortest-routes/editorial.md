## Problem

**List the ferries used by at least one route with the fewest rides from a to b.**

```text
Input     Output
6 7 1 5   5
1 2       1 2 3 4 6
1 3
2 4
3 4
2 3
4 5
5 6
```

The fewest rides from 1 to 5 is 3. Ferries 1, 2, 3, 4 and 6 are on a route of 3 rides. Ferry 5 joins 2 and 3, which are both 1 ride from island 1, and ferry 7 goes past the temple.

## Understand The Problem

- A ferry can be ridden in either direction.
- A ferry counts if any one shortest route uses it.
- Ferries are named by their place in the input.

> **Note:** Two islands of a shortest route may share a ferry that no shortest route uses.

## Coming Up With The Solution

### Example 1: a diamond with a bar

Take ferries 1-2, 1-3, 2-3, 2-4 and 3-4 with a = 1, b = 4. The fewest rides is 2. All ferries except 2-3 are on such a route. Using 2-3 would need 3 rides.

**Why this example?** Islands 2 and 3 are both on shortest routes, yet the ferry between them is not.

### Brute force

Get ride counts by reading all ferries again and again, then test each ferry. On a long chain this is billions of steps.

### Optimal

Let D be the rides from a to b. Run one queue search from a and one from b. A ferry x-y lies on a shortest route exactly when rides from a to x, plus 1, plus rides from y to b equals D, or the same the other way round. Test every ferry once.

## Writing The Solution

Read the input, call `ferriesToPaint`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ferries-to-paint-on-shortest-r-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: painting a ferry because both of its islands are on shortest routes.

**For a whole edge, add the distance before it, 1, and the distance after it.**
