## Problem

**For steps l to r from x litres, give the final level and the spilled litres, while single steps change.**

```text
Input       Output
4 3 10      0 1
7 6 -20 4   8 1
2 2 3 5
1 3 -2
2 2 3 5
```

The first question spills 1 litre at step 2, and step 3 then empties the tank.

## Understand The Problem

- Fuel above C is lost and counted; a draw from too little fuel is simply smaller.
- The order of the steps matters.
- A question never changes the plan.

> **Note:** Both the level and the spill of a whole block must be computable from x alone.

## Coming Up With The Solution

### Example 1: one extra litre

Take C = 5 and steps +4, -6, +7. From 0: 4, 0, 5 with 2 spilled. From 5: 5 with 4 spilled, 0, 5 with 2 spilled, 6 in all. The extra 5 litres show up as 4 more litres spilled, one was lost at the floor.

**Why this example?** It shows that two different starts can end at the same level and still spill different amounts.

### Brute force

Run the steps of every question. That is about 10^9 steps at the limits.

### Optimal

A block maps x to clamp(x + s, lo, hi), and two such maps join into one. Start with one litre more: it stays in the tank, or is swallowed at the floor, or spills. Low starts meet the floor, high starts meet the ceiling, so a block spills a + max(0, x - t). Its values at 0 and C fix a and t. A segment tree joins blocks by running the right child from the level the left child leaves.

## Writing The Solution

Read the input, call `tankLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bowser-tank-spilled-litres-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: adding the two children's spills for the same x. The second child starts at another level.

**Ask where one extra unit of input goes, and the shape of the answer appears.**
