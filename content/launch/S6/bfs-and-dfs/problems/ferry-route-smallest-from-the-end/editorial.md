## Problem

**Find the shortest route from 1 to n that is smallest when read from n backwards.**

```text
Input   Output
6 6     3
1 2     1 3 4 6
1 3
2 5
3 4
5 6
4 6
```

Both 1 2 5 6 and 1 3 4 6 take 3 rides. Read backwards they are 6 5 2 1 and 6 4 3 1. The second is smaller at its first difference.

## Understand The Problem

- Only routes with the fewest rides are in the game.
- They are compared from island n towards island 1.
- The route is still printed from 1 to n.

> **Note:** Comparing from the start gives a different route. In the sample it would pick 1 2 5 6.

## Coming Up With The Solution

### Example 1: two ways into the lighthouse

Take ferries 1-3, 3-5, 1-4, 4-2 and 2-5 with n = 5. Island 5 is 2 rides away through 3, but 3 rides through 4 and 2. Only the first counts, so the route is 1 3 5, although 2 is smaller than 3.

**Why this example?** A small island number never makes a longer route acceptable.

### Brute force

Get ride counts by reading all ferries again and again, then search the whole ferry list at every step back. Long chains make this billions of steps.

### Optimal

Run a queue search from island 1. An island x can have y just before it exactly when they share a ferry and y is one ride nearer. Every such y lies on a shortest route, so take the smallest one, and repeat from y. Each neighbour list is read once. Reverse the route at the end.

## Writing The Solution

Read the input, call `bookRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ferry-route-smallest-from-the-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: searching from island 1 and choosing small islands forwards, or keeping the first parent the queue found.

**Build the path from the end where the comparison begins.**
