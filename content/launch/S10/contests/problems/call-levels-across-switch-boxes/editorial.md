## Problem

**Find the cheapest way from box 1 to box n when each cable needs the signal at its own level and only raising costs.**

```text
Input      Output
4 4        7
1 2 1 5
2 4 1 3
1 3 2 1
3 4 10 1
```

In the first sample the signal climbs to 5 once, and coming down to 3 for the next cable is free, so the total is 7.

## Understand The Problem

- The cost of the rest of a route depends on the box and the current level.
- Lowering is free, raising costs exactly the gap.
- Delays add up on every use of a cable.

> **Note:** The answer can pass `10^13`, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: a dearer start that pays off

Join boxes 1 and 2 twice: delay 5 at level 1, and delay 3 at level 20. One more cable 2-3 has delay 0 and level 20. The first cable brings the call to box 2 for 6 units, and climbing from 1 to 20 then costs 19: total 25. The second reaches box 2 for 23 units and needs nothing more: total 23.

**Why this example?** It shows that the best cost to a box alone does not decide: the level must be kept with it.

### Brute force

Store a cost for every box and every level, and relax all cables again and again. It is far too slow for 25000 cables.

### Optimal

A box only ever needs the levels of its own cables. Make one state for each such pair and sort the levels of a box. Join neighbouring states: going up costs the difference and going down costs 0. Climbing several levels then adds up to exactly the gap, so the chain replaces all pairs. A cable joins the two states with its level and costs its delay. Start at the lowest level of box 1, paying it, and run Dijkstra until a state of box `n` is taken out.

## Writing The Solution

Read the input, call `cheapestCall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:call-levels-across-switch-boxe-run]]

The time complexity is O(m log m) and the extra space is O(m).

Common mistake: joining every pair of levels at a box, or every pair of cables. A box with 25000 cables makes that quadratic.

**When a change costs the difference of two values, chain the sorted values.**
