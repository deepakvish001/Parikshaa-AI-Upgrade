## Problem

**Find the shortest length and the number of shortest routes when two steep legs may not follow each other.**

```text
Input     Output
4 5       8 2
1 2 3 1
2 4 3 1
1 3 4 0
3 4 4 0
2 3 1 0
```

The route 1-2-4 of length 6 is not allowed. The two allowed routes of length 8 are 1-3-4 and 1-2-3-4.

## Understand The Problem

- Legs are one-way and there is no circle.
- `steep` only limits which leg may come next.
- Parallel legs make different routes.

> **Note:** The shortest way to a platform is not always the one to keep: it may end on a steep leg and block the next one.

## Coming Up With The Solution

### Example 1: a platform reached two ways

Platform 2 is reached by a steep leg of length 1 and by an flat leg of length 4. The leg from 2 to 3 is steep with length 1. Only the flat way may continue, so the answer is 5 with 1 route, not 2.

**Why this example?** It shows that the longer arrival is the one that wins, so both must be stored.

### Brute force

Walk every allowed route and remember the shortest length with its count. With two legs between every pair of platforms in a line the routes double at each step.

### Optimal

Make the state a platform together with the type of the last leg. For each state keep the shortest length and the number of routes with it. Handle platforms in topological order. From state `(u, last)` take every leg of `u`, unless both `last` and the leg are steep, and offer length plus leg to state `(v, steep)`: a shorter offer replaces, an equal one adds its count. At platform `n` take the smaller of the two lengths and add the counts of the states that have it.

## Writing The Solution

Read the input, call `shortestWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bridge-walk-no-two-steep-legs-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: storing one best value per platform, or forgetting to add both counts when the two end states tie.

**If the next move depends on the previous one, put the previous one into the state.**
