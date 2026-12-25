## Problem

**Choose whole releases so that the tank rules hold and the sum of their squares is as small as possible.**

```text
Input     Output
4 2       22
6 1 1 0
```

Day 1 must release 4 units, which costs 16. The other 4 units go out as 1, 1 and 2, which costs 6. Together 22.

## Understand The Problem

- Up to day `i`, at most all the water that came can be released.
- At least that water minus `C` must be released.
- On the last day, both values are equal to all the water.

> **Note:** Write `X_i` for the total release up to day `i`. The rules say only `L_i ≤ X_i ≤ U_i`: two walls.

## Coming Up With The Solution

### Example 1: a late flood

Let C = 3 and let the water be 2, 2, 0, 9, 0. After day 4, at least 13 - 3 = 10 units must be gone. On the first three days only 4 units came, so all 4 should go before the flood, spread as 1, 1, 2. Then day 4 releases 6 and day 5 releases 3. The damage is 1 + 1 + 4 + 36 + 9 = 51.

**Why this example?** The upper wall at day 3 and the lower wall at day 4 both bend the line.

### Brute force

A table over the amount left in the tank needs all pairs of levels each day, hopeless for 10^5 days.

### Optimal

If two neighbour releases differ by 2 or more and one unit can move to the smaller one, the damage falls. So the line of `X_i` bends up only at the upper wall and down only at the lower wall: a string pulled tight. Keep the last fixed corner, the hull of the lower wall and the hull of the upper wall from it. When a new point of one wall falls outside the first edge of the other hull, the corner moves along that hull. Every point enters and leaves once. A straight part of `d` days with `w` units gives `w mod d` days with one unit more than the others.

## Writing The Solution

Read the input, call `leastDamage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:plantation-tank-calmest-releas-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: releasing the average and reacting only when a wall is reached.

**With a convex cost, "as even as allowed" is a tight string.**
