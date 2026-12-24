## Problem

**Count the routes from gate 1 to gate n with at most one leaky canal.**

```text
Input   Output
4 5     2
1 2 1
2 4 1
1 3 0
3 4 1
1 4 0
```

There are three routes to gate 4. The route through gate 2 uses two leaky canals and is refused, so the answer is 2.

## Understand The Problem

- `w = 1` marks a leaky canal.
- A route is judged by the number of leaky canals on it, not by its length.
- There are no circles, so the number of routes is finite.

> **Note:** Gates with no water may still have canals going out, and they must be processed so that others become ready.

## Coming Up With The Solution

### Example 1: a gate fed by a dry gate

Take canals `1 2 1`, `3 2 0` and `2 4 0`. Gate 3 gets no water but still has to be processed before gate 2. Gate 2 gets one route with one leak, and passes it to gate 4. The answer is 1.

**Why this example?** Gate 3 is not reachable, yet gate 2 waits for it. Starting the order only at gate 1 would stop early.

### Brute force

Follow each route one by one. A row of diamonds doubles the number of routes each time, far beyond any limit.

### Optimal

Keep `clean` and `leaky` counts for each gate, with `clean[1] = 1`. Make a topological order from all gates with no incoming canal. A sound canal adds both counts to the next gate. A leaky canal adds only the clean count to the next gate's leaky count. Take all sums modulo 1000000007 and add the two at gate `n`.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-routes-with-one-leak-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: processing gates by their numbers.

**A small extra state, here the leaks used, turns path counting into a few counts per node.**
