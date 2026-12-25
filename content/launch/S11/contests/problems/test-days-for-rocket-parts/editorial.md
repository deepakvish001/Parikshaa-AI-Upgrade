## Problem

**Choose one test day for every part so that the order rules hold and day costs plus waiting costs are as small as possible.**

```text
Input     Output
3 3 1 1   7
1 5 9
0 3 6
9 6 1
1 2 1
2 3 2
```

Part 1 takes day 1 for 1. Part 2 must be at least one day later and takes day 2 for 3. Part 3 takes day 3 for 1, and waits one day behind part 2 at 2 per day. The total is 7.

## Understand The Problem

- A rule asks only for a lower bound on a difference; it says nothing about which days are used.
- A share costs more the further apart the two days are.
- Days may repeat and may stay empty.

> **Note:** The answer to the question whether the day of a part is at least d is yes for all small d and no for all large d.

## Coming Up With The Solution

### Example 1: two parts, two days

Take costs 4 and 1 for part 1, costs 1 and 4 for part 2, and a share of weight 2. Apart the plan costs 1 + 1 + 2 = 4. Together on either day it costs 5. So the parts take different days.

**Why this example?** The cheapest single day of each part can still be right when the waiting is small.

### Brute force

Try all K to the power n plans. With 25 days and 40 parts that is hopeless.

### Optimal

Give part i the points (i, d) for d from 1 to K + 1. Point (i, 1) is the source and (i, K + 1) is the sink. The edge from (i, d) to (i, d + 1) has capacity cost[i][d], and the edge back is infinite, so a finite cut crosses each chain exactly once, at the chosen day. A share adds edges of capacity w both ways between equal d; exactly |day_u - day_v| of them are cut. A rule x y g adds an infinite edge from (x, d) to (y, d + g), and to the sink when d + g is past K. The minimum cut is the answer; if it is infinite, print -1.

## Writing The Solution

Read the input, call `cheapestPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:test-days-for-rocket-parts-run]]

The time complexity is O(V^2 E) with V about n·K and the extra space is O(n·K + (a + s)·K).

Common mistake: forgetting the infinite back edges, or skipping the rule for late days.

**Ordered choices with difference costs become one cut through parallel chains.**
