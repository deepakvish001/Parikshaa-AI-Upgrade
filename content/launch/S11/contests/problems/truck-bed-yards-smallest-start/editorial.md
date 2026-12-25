## Problem

**For each trip, find the smallest starting load that leaves at least t bricks at the end.**

```text
Input       Output
3 4         0
5 -3 4      0
10 10 6     4
1 2
2 3
2 1 3 6
2 3 1 6
1 2 -8 10
2 1 3 5
```

In sample 1 the empty truck goes 5, 2, 6 from yard 1 to yard 3, which already reaches 6. After the change it needs 4 to end with 5.

## Understand The Problem

- A yard loads or unloads first and only then cuts the load to its limit.
- The truck can never hold a negative number.
- A change stays for all later trips.

> **Note:** More bricks at the start never gives fewer bricks at the end.

## Coming Up With The Solution

### Example 1: two yards with a floor

Yard A has a = −9 and h = 50, yard B has a = 3 and h = 50. Start with 4: A leaves 0, B gives 3. Start with 12: A leaves 3, B gives 6. So the route is x − 6 with a floor of 3 and a ceiling of 50.

**Why this example?** The floor shows that the route is not just the sum of the changes.

### Brute force

Walk the route and binary search the start. With 20000 trips on a long line this is billions of steps.

### Optimal

One yard is x + a clamped to [0, h]. Two clamped shifts in a row are again a clamped shift: add the shifts, and push the first floor and ceiling through the second. So a segment tree can store each stretch, once top to bottom and once bottom to top. Heavy-light decomposition gives O(log n) stretches per route; join them in driving order. Then f(x) ≥ t: -1 if hi < t, 0 if lo ≥ t, else max(0, t − a).

## Writing The Solution

Read the input, call `answerTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:truck-bed-yards-smallest-start-run]]

The time complexity is O(n + q log² n) and the extra space is O(n).

Common mistake: joining the upward part in the downward order.

**A clamp of a shift stays a clamp of a shift, so whole paths fit in three numbers.**
