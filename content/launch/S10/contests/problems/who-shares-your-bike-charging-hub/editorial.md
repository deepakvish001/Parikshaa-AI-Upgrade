## Problem

**Under opening and closing hubs, count the junctions of a zone that use the same hub as its top junction.**

```text
Input     Output
5 4       5
1 1 3 3   2
2 1       3
1 3
2 1
2 3
```

With no hub all five junctions match. A hub at 3 takes junctions 3, 4 and 5 for itself, so junction 1 keeps two.

## Understand The Problem

- The hub of a junction is the nearest open one above it, or itself.
- A hub opened inside the zone takes its whole part away.
- Hubs above `v` do not change who shares with `v`, they only raise every count.

> **Note:** A flip changes one number for a whole zone, and zones are stretches in depth-first order.

## Coming Up With The Solution

### Example 1: a chain with two hubs

Take the chain 1-2-3-4 with hubs at 2 and 4. The numbers of open hubs on the way are 0, 1, 1, 2. For v = 2 the zone holds 1, 1, 2, so the smallest value 1 appears twice: junctions 2 and 3.

**Why this example?** Nested hubs are exactly where simple subtraction of zones goes wrong.

### Brute force

For each question, look at every junction of the zone and walk up to find its hub. A long road makes that far too slow.

### Optimal

Let `c(x)` be the number of open hubs on the way from x to the depot. In the zone of v, `c(x) ≥ c(v)`, with equality exactly when no hub opens between them, that is when x shares the hub. Put the junctions in depth-first order, add ±1 to a zone on a flip, and keep the minimum and its count in a segment tree.

## Writing The Solution

Read the input, call `sharedHub`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:who-shares-your-bike-charging-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: subtracting the zones of all open hubs below v, which removes nested ones twice.

**Counting who has no extra hub is counting the minimum.**
