## Problem

**Decide whether some ride from the depot along one-way lanes never stops.**

```text
Input   Output
5 5     FOREVER
1 2
2 3
3 4
4 2
1 5
```

From the depot the rider reaches point 2, and lanes 2 to 3, 3 to 4 and 4 to 2 make a loop. So he can circle for ever.

## Understand The Problem

- A lane can be used only in its own direction.
- The rider chooses, so one good loop is enough for `FOREVER`.
- A loop that cannot be reached from point 1 does not matter.

> **Note:** A town has only so many points, so an endless ride must come back to a point, which means a directed loop.

## Coming Up With The Solution

### Example 1: two ways that join

Take lanes 1-2, 2-3, 1-3. The walk goes to 2, then to 3, and finishes 3 and 2. Then the depot tries lane 1-3. Point 3 is already finished, so this is not a loop. The answer is `ENDS`.

**Why this example?** Point 3 is met twice, but the lanes never go in a circle. This is where one visited mark fails.

### Brute force

Keep the set of points reachable after exactly 1, 2, 3 and more lanes. If the set is still not empty after `n` lanes, there is a loop. That is up to `n` rounds over all lanes, too slow for 100000 points.

### Optimal

Walk depth-first from point 1 with three marks. A point is new, on the current path, or finished. A lane into a new point goes deeper. A lane into a point on the path closes a loop. A lane into a finished point is safe, because everything after it was already checked. Use your own stack, since a path can be very long.

## Writing The Solution

Read the input, call `canRideForever`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:depot-rider-who-can-ride-forev-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: treating every visited point as a loop. Only points on the current path count.

**In a directed graph a loop is an edge back into the current path.**
