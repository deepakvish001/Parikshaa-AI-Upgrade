## Problem

**For every waypoint, count the flights that pass over it or over one of its neighbours.**

```text
Input   Output
5 3     1 2 3 2 1
1 2
2 3
3 4
4 5
1 2
4 5
3 3
```

In the line 1-2-3-4-5, waypoint 3 is near all three flights. Waypoint 1 hears only the flight from 1 to 2.

## Understand The Problem

- The operator's waypoints form a star: the centre and its neighbours.
- A flight is counted once, however many of them it passes.
- A flight that stays at one waypoint is still a route.

> **Note:** Simply adding the counts of the star's waypoints counts long routes many times.

## Coming Up With The Solution

### Example 1: a star with three arms

Let waypoint 1 join 2, 3 and 4, with flights 2 to 3 and 4 to 4. For the operator at 1, waypoint counts are 1, 1, 1, 1 and airway counts are 1, 1, 0. So 4 - 2 = 2 flights.

**Why this example?** One flight covers three waypoints of the star and must be counted once.

### Brute force

List the waypoints of each route and test it against every star. That is about n times q times n work, hopeless at 50000.

### Optimal

A route and a star share either nothing or one connected piece, and in a connected piece of a tree the waypoints are one more than the airways. So the answer of w is the sum of flights over the star's waypoints minus the sum over its airways. Both kinds of counts come from differences: mark the two ends and their lowest common ancestor, then add subtrees upwards. Finally, each airway adds to both its ends.

## Writing The Solution

Read the input, call `heardFlights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:waypoint-operators-flights-hea-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: using the same difference marks for waypoints and airways. The meeting waypoint belongs to the route, but no airway above it does.

**On a tree, a connected piece has one more vertex than edges, so subtracting edges removes double counting.**
