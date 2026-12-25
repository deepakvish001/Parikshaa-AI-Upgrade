## Problem

**After each new farm, find the cheapest centre point, and add up the daily costs of all these points.**

```text
Input   Output
4 1 3   10
10 1    10
2 1     20
20 2    10
5 4     124
```

The daily costs are 0, 8, 28 and 88, so the last line is 124. Coming down costs 3 and climbing costs 1, so at least three quarters of the cans must be at or below the centre.

## Understand The Problem

- `w` cans pay together, so a farm counts `w` times.
- The two directions have different prices.
- On a flat stretch of equal cost, the lowest point is wanted.

> **Note:** Raising the centre by 1 km changes the cost by `a` times the cans at or below minus `b` times the cans above. This only grows as the centre rises.

## Coming Up With The Solution

### Example 1: one far farm with many cans

Take a = b = 1 and light farms at 1 to 6, one can each. A farm at 100 with 20 cans joins. The point must jump from 3 up to 100, because 20 of the 26 cans are there.

**Why this example?** It shows that one arrival can move the point past many farms.

### Brute force

Keep the farms sorted, find the first point that satisfies the rule, then add all the costs again. For 10^5 farms that is billions of steps. The sum is asked so that every daily cost must really be computed.

### Optimal

The best point is the first farm point where `(a + b)` times the cans at or below is at least `b` times all cans. Keep the farms up to that point in a max-heap and the others in a min-heap, with cans and the sum of `x·w` on both sides. Push the new farm, move tops until the rule holds with as few farms below as possible, and compute the cost from the four sums. A farm brings at most 20 cans, so only a few tops move.

## Writing The Solution

Read the input, call `centreReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chilling-centre-on-hill-road-run]]

The time complexity is O(q · 20 · log q) and the extra space is O(q).

Common mistake: keeping the middle farm, or moving only one top after a heavy farm joins.

**Unequal prices turn the running median into a running share, and two heaps can hold any share.**
