## Problem

**With `B` rupees, fence the largest plot with whole sides beside a wall, and report the smallest best `x`.**

```text
Input    Output
1        25 5
20 2 1
```

The money is `2x + 2y <= 20`, so `x + y <= 10`, and the product is largest at 5 and 5.

## Understand The Problem

- `x` is the one long side that needs fence, `y` is each short side.
- The two short sides cost `2q` for every metre of `y`.
- `0 0` means even a 1 by 1 plot is too costly.

> **Note:** `B` can be 6 billion, so trying every `x` is too slow.

## Coming Up With The Solution

### Example 1: an uneven price

Take `B = 30`, `p = 3`, `q = 2`. Then `3x + 4y <= 30`. At `x = 4`, `y = 4` and area 16. At `x = 5`, `y = 3` and area 15. At `x = 6`, `y = 3` and area 18. At `x = 7`, `y = 2` and area 14. The best is `x = 6`.

**Why this example?** The middle is `x = 5`, yet `x = 6` wins because it wastes no money.

### Brute force

Try every `x`, take the largest `y`, keep the best. With cheap fence this is billions of steps.

### Optimal

Write `Q = 2q`. With fractions, `px` and `Qy` add to at most `B`, and their product is largest when both are `B/2`, so `x0 = B/(2p)`. With whole metres some money is wasted, and that changes. But `x` and `x - Q` waste the same money: `y` grows by exactly `p`. The new area is the old one plus `px - Qy - pQ`, which is positive when `x > x0 + Q`. The same step upwards works when `x < x0 - Q`. So every best `x` lies within `Q` of `x0`, and we try only those, at most about 4000.

## Writing The Solution

Read the input, call `bestPlot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-biggest-plot-along-canal-run]]

The time complexity is O(q) for one farmer and the extra space is O(1).

Common mistake: checking only the two numbers beside `x0`, or multiplying in 32 bits.

**The real-number answer tells where to look; a short proof tells how far.**
