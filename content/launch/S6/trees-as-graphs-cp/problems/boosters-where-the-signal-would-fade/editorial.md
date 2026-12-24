## Problem

**Apply the booster rule outward from the exchange and count the boosters.**

```text
Input   Output
6 10    1
1 2 6
2 3 5
2 4 7
4 5 3
4 6 2
```

Joint 2 is 6 m out, so it needs a booster for both cables. Joint 4 is then 7 m past the booster, and its longest cable is 3 m, giving exactly 10.

## Understand The Problem

- A booster sits at a joint, not on a cable.
- One booster covers all cables going farther from that joint.
- Distance equal to `reach` needs no booster.

> **Note:** The rule is fixed, so there is nothing to optimise: you only have to follow it in the right order.

## Coming Up With The Solution

### Example 1: one booster for two cables

Take reach 6, cable 1-2 of 4 m, and cables 2-3 of 3 m and 2-4 of 5 m. At joint 2 the longer cable gives 9 m, so one booster goes there. Joints 3 and 4 then receive 3 m and 5 m. One booster in total.

**Why this example?** Two outward cables are both too long, yet only one booster is bought.

### Brute force

For every joint replay the route from the exchange and apply the rule along it. On a line of 40000 joints this is hundreds of millions of steps.

### Optimal

Visit joints in breadth-first order. First note the longest outward cable of each joint. The distance at a joint is the value its parent passes on plus the cable length. If it plus the longest outward cable exceeds `reach`, count one booster and reset to 0.

## Writing The Solution

Read the input, call `boosters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:boosters-where-the-signal-woul-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting one booster for every long cable.

**Information that flows from parent to child needs one pass in BFS order.**
