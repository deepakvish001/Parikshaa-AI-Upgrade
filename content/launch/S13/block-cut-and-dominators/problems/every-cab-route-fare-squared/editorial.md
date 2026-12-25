## Problem

**Add the squares of the lengths of all routes in a city where every road lies on at most one ring.**

```text
Input   Output
5 5     319
1 2 2
2 3 1
3 4 3
4 2 2
4 5 1
```

The ring 2, 3, 4 gives two routes to every pair that crosses it. The ten pairs of crossings add up to 319.

## Understand The Problem

- `w` is the length of a road, and a fare is the square of the whole length, not the sum of the squares of its roads.
- Every way around a ring is a route of its own, so a pair can have many routes.
- A route and its reverse are counted once.

> **Note:** One crossing alone has no route, so the answer is `0`.

## Coming Up With The Solution

### Example 1: a triangle with equal sides

Take a triangle whose three roads all have length 2. Each pair has a direct route of length 2 and one of length 4 through the third crossing. That is 4 + 16 = 20 a pair and 60 in all.

**Why this example?** Even the smallest ring shows that both ways count, also the long one.

### Brute force

Drive every route by backtracking. A street of 30000 crossings has about 450 million routes, and a chain of rings has far more than any computer can drive.

### Optimal

Walk the city depth-first. For each crossing keep the count, the sum and the sum of squares of the routes going down. Adding d to all lengths changes the squares by `2·d·sum + d·d·count`. Gluing two groups gives `qa·cb + 2·sa·sb + ca·qb`. On a ring, use one running group shifted by minus the position and one shifted by plus the position.

## Writing The Solution

Read the input, call `totalFare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-cab-route-fare-squared-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: keeping one way around the ring, or leaving out the `2·sa·sb` part when two groups meet.

**Count, sum and sum of squares are enough to glue paths with a squared cost.**
