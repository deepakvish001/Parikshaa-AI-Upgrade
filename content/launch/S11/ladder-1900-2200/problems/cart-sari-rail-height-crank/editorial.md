## Problem

**Find the least effort from stall 1 to stall n when each lane needs its own rail height.**

```text
Input       Output
4 4 3 1     22
1 2 4 10
2 3 4 14
3 4 2 14
1 3 30 14
```

The rail starts free at 10, so the first lane costs only 4. Raising it to 14 costs 4 times 3, which is 12. The next two lanes keep height 14, so the total is 4 + 12 + 4 + 2 = 22.

## Understand The Problem

- The first height costs nothing.
- Raising and lowering have different prices.
- A stall may be visited again.

> **Note:** The cheapest way to reach a stall can leave the rail at a bad height, so one value per stall is not enough.

## Coming Up With The Solution

### Example 1: going down costs too

Take `up` 2 and `down` 1, lanes 1-2 of length 3 at height 8 and 2-3 of length 4 at height 5. Start at 8, walk 3, lower by 3 for 3, and walk 4. The total is 10. Going the other way, from 3 to 1, would raise by 3 and cost 6, so the total would be 13.

**Why this example?** The two directions of the same road have different totals.

### Brute force

Keep the best effort for each lane and direction and try every following lane. A busy stall makes this quadratic.

### Optimal

Make a point for each pair of stall and height used by a lane there. Each lane joins two points of the same height. At one stall, sort the heights and join each to the next, going up with the raising price and down with the lowering price. A long change is the sum of small steps, so its price is right. There are at most `2m` points and a few edges per point. Run Dijkstra from all points of stall 1 with distance 0.

## Writing The Solution

Read the input, call `cheapestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cart-sari-rail-height-crank-run]]

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: joining every pair of heights at a stall, or keeping a single best arrival per stall.

**A price that is linear in a gap can be split into steps between sorted neighbours.**
