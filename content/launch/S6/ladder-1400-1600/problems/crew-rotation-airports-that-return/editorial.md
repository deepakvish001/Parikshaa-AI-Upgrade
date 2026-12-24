## Problem

**Count the airports that lie on a loop of the rotation sheet, and count the loops.**

```text
Input       Output
5           3 1
2 3 1 1 4
```

A crew from 1 flies 1, 2, 3 and is back at 1. A crew from 5 goes to 4, then 1, and stays in that loop, never seeing 5 again.

## Understand The Problem

- Each airport has exactly one next airport.
- A flight from an airport to itself is a loop of size 1.
- Airports that only lead into a loop are not home airports.

> **Note:** Every crew ends up in some loop, so there is always at least one.

## Coming Up With The Solution

### Example 1: one tail and one small loop

Take 4 airports with next airports 2, 3, 2, 1. Airport 4 has no landing flight, so remove it. Now airport 1 has none, so remove it too. Airports 2 and 3 still have one landing flight each. They are the 2 home airports, in 1 loop.

**Why this example?** Removing airport 4 makes airport 1 removable. It shows that the removal must continue.

### Brute force

From every airport follow up to n flights and check whether you return. With 100000 airports in a long chain this is about 10 billion steps.

### Optimal

A home airport has a flight landing from another home airport, or from itself. An airport with no landing flight cannot be one. Delete it, lower the landing count of its next airport, and repeat with a stack. When nothing more can be deleted, every remaining airport has exactly one remaining landing flight, so the rest is a set of separate loops. Walk each one, mark its airports, and count one loop per walk.

## Writing The Solution

Read the input, call `returnLoops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crew-rotation-airports-that-re-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking every airport with a landing flight as a home airport. An airport in the middle of a tail has a landing flight but no crew returns to it.

**Peel off in-degree zero until only cycles remain.**
